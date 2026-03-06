import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../src/server.js';
import Task from '../src/models/Task.js';

let mongoServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect();
    }
    await mongoose.connect(mongoUri);
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

beforeEach(async () => {
    await Task.deleteMany({});
});

describe('Tasks API', () => {
    describe('GET /api/tasks', () => {
        it('should return empty array when no tasks exist', async () => {
            const response = await request(app).get('/api/tasks');
            expect(response.status).toBe(200);
            expect(response.body).toEqual([]);
        });

        it('should return all tasks', async () => {
            const task1 = new Task({ title: 'Test Task 1', description: 'Description 1' });
            const task2 = new Task({ title: 'Test Task 2', description: 'Description 2' });
            await task1.save();
            await task2.save();

            const response = await request(app).get('/api/tasks');
            expect(response.status).toBe(200);
            expect(response.body).toHaveLength(2);
            expect(response.body[0].title).toBe('Test Task 2');
            expect(response.body[1].title).toBe('Test Task 1');
        });
    });

    describe('POST /api/tasks', () => {
        it('should create a new task', async () => {
            const newTask = {
                title: 'New Task',
                description: 'Task description'
            };

            const response = await request(app)
                .post('/api/tasks')
                .send(newTask);

            expect(response.status).toBe(201);
            expect(response.body.title).toBe('New Task');
            expect(response.body.description).toBe('Task description');
            expect(response.body.status).toBe('active');
            expect(response.body.completedAt).toBeNull();
        });

        it('should return 400 if title is missing', async () => {
            const response = await request(app)
                .post('/api/tasks')
                .send({ description: 'No title' });

            expect(response.status).toBe(400);
        });
    });

    describe('PUT /api/tasks/:id', () => {
        it('should update task status to completed', async () => {
            const task = new Task({ title: 'Test Task' });
            await task.save();

            const response = await request(app)
                .put(`/api/tasks/${task._id}`)
                .send({ status: 'completed' });

            expect(response.status).toBe(200);
            expect(response.body.status).toBe('completed');
            expect(response.body.completedAt).not.toBeNull();
        });

        it('should return 404 for non-existent task', async () => {
            const fakeId = new mongoose.Types.ObjectId();
            const response = await request(app)
                .put(`/api/tasks/${fakeId}`)
                .send({ status: 'completed' });

            expect(response.status).toBe(404);
        });
    });

    describe('DELETE /api/tasks/:id', () => {
        it('should delete a task', async () => {
            const task = new Task({ title: 'Test Task' });
            await task.save();

            const response = await request(app)
                .delete(`/api/tasks/${task._id}`);

            expect(response.status).toBe(200);
            expect(response.body.message).toBe('Task deleted successfully');

            const deletedTask = await Task.findById(task._id);
            expect(deletedTask).toBeNull();
        });

        it('should return 404 for non-existent task', async () => {
            const fakeId = new mongoose.Types.ObjectId();
            const response = await request(app)
                .delete(`/api/tasks/${fakeId}`);

            expect(response.status).toBe(404);
        });
    });
});
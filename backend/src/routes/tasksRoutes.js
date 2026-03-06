import express from "express";
const router = express.Router();
import { getallTasks, createdTask, updateTask, deleteTask } from "../controllers/tasksControllers.js";  

router.get('/', getallTasks);
router.post('/', createdTask);
router.put('/:id', updateTask);     //express cho phep thay doi 1 hoac nhieu thuoc tinh trong 1 resource
router.delete('/:id', deleteTask);

export default router;
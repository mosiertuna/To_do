import React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import TaskList from '../components/TaskList'

// Mock TaskEmptyState
vi.mock('../components/TaskEmptyState', () => ({
    default: () => <div>No tasks</div>
}))

// Mock TaskCard
vi.mock('../components/TaskCard', () => ({
    default: ({ task }) => <div>{task.title}</div>
}))

describe('TaskList', () => {
    it('shows loading state', () => {
        render(<TaskList tasks={[]} loading={true} onToggle={() => { }} onDelete={() => { }} onEdit={() => { }} />)

        expect(screen.getByText('Loading tasks...')).toBeInTheDocument()
    })

    it('renders tasks when not loading', () => {
        const mockTasks = [
            { _id: '1', title: 'Task 1', status: 'active' },
            { _id: '2', title: 'Task 2', status: 'completed' }
        ]

        render(<TaskList tasks={mockTasks} loading={false} onToggle={() => { }} onDelete={() => { }} onEdit={() => { }} />)

        expect(screen.getByText('Task 1')).toBeInTheDocument()
        expect(screen.getByText('Task 2')).toBeInTheDocument()
    })

    it('shows empty state when no tasks', () => {
        render(<TaskList tasks={[]} loading={false} onToggle={() => { }} onDelete={() => { }} onEdit={() => { }} />)

        expect(screen.getByText('No tasks')).toBeInTheDocument()
    })
})
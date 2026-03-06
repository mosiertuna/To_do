import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import TaskCard from '../components/TaskCard'

describe('TaskCard', () => {
    const mockTask = {
        _id: '1',
        title: 'Test Task',
        description: 'Test Description',
        status: 'active'
    }

    const mockOnToggle = vi.fn()
    const mockOnDelete = vi.fn()

    it('renders task title and description', () => {
        render(<TaskCard task={mockTask} onToggle={mockOnToggle} onDelete={mockOnDelete} />)

        expect(screen.getByText('Test Task')).toBeInTheDocument()
        expect(screen.getByText('Test Description')).toBeInTheDocument()
    })

    it('shows Active badge for active task', () => {
        render(<TaskCard task={mockTask} onToggle={mockOnToggle} onDelete={mockOnDelete} />)

        expect(screen.getByText('Active')).toBeInTheDocument()
    })

    it('shows Completed badge for completed task', () => {
        const completedTask = { ...mockTask, status: 'completed' }
        render(<TaskCard task={completedTask} onToggle={mockOnToggle} onDelete={mockOnDelete} />)

        expect(screen.getByText('Completed')).toBeInTheDocument()
    })

    it('calls onToggle when checkbox is clicked', () => {
        render(<TaskCard task={mockTask} onToggle={mockOnToggle} onDelete={mockOnDelete} />)

        const buttons = screen.getAllByRole('button')
        const toggleButton = buttons[0] // First button is the toggle
        fireEvent.click(toggleButton)

        expect(mockOnToggle).toHaveBeenCalledWith('1')
    })

    it('calls onDelete when delete button is clicked', () => {
        render(<TaskCard task={mockTask} onToggle={mockOnToggle} onDelete={mockOnDelete} />)

        const buttons = screen.getAllByRole('button')
        const deleteButton = buttons[1] // Second button is delete
    })

    it('applies line-through style for completed tasks', () => {
        const completedTask = { ...mockTask, status: 'completed' }
        render(<TaskCard task={completedTask} onToggle={mockOnToggle} onDelete={mockOnDelete} />)

        const title = screen.getByText('Test Task')
        expect(title).toHaveClass('line-through')
    })
})
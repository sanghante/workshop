import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TaskItem } from './TaskItem'
import type { Task } from '../data/tasks'

const task: Task = { id: 1, title: 'Write release notes', status: 'active' }

describe('TaskItem', () => {
  it('renders the task title', () => {
    render(<TaskItem task={task} onToggle={() => {}} />)
    expect(screen.getByText('Write release notes')).toBeInTheDocument()
  })

  it('shows an unchecked checkbox for an active task', () => {
    render(<TaskItem task={task} onToggle={() => {}} />)
    expect(screen.getByRole('checkbox')).not.toBeChecked()
  })

  it('shows a checked checkbox for a done task', () => {
    render(<TaskItem task={{ ...task, status: 'done' }} onToggle={() => {}} />)
    expect(screen.getByRole('checkbox')).toBeChecked()
  })

  it('calls onToggle with the task id when clicked', async () => {
    const onToggle = vi.fn()
    render(<TaskItem task={task} onToggle={onToggle} />)
    await userEvent.click(screen.getByRole('checkbox'))
    expect(onToggle).toHaveBeenCalledWith(1)
  })
})

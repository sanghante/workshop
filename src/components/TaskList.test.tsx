import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TaskList } from './TaskList'
import { seedTasks } from '../data/tasks'

describe('TaskList', () => {
  it('renders every seed task', () => {
    render(<TaskList />)
    for (const task of seedTasks) {
      expect(screen.getByText(task.title)).toBeInTheDocument()
    }
  })

  it('toggles a task between active and done', async () => {
    render(<TaskList />)
    const checkbox = screen.getAllByRole('checkbox')[1]
    expect(checkbox).not.toBeChecked()
    await userEvent.click(checkbox)
    expect(checkbox).toBeChecked()
  })

  it('adds a new task from the form', async () => {
    render(<TaskList />)
    await userEvent.type(screen.getByLabelText('New task title'), 'Ship it')
    await userEvent.click(screen.getByRole('button', { name: 'Add' }))
    expect(screen.getByText('Ship it')).toBeInTheDocument()
  })
})

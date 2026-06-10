import { useState } from 'react'
import { seedTasks, type Task } from '../data/tasks'
import { TaskItem } from './TaskItem'

export function TaskList() {
  const [tasks, setTasks] = useState<Task[]>(seedTasks)
  const [newTitle, setNewTitle] = useState('')

  function toggleTask(id: number) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? { ...task, status: task.status === 'done' ? 'active' : 'done' }
          : task,
      ),
    )
  }

  function addTask(event: React.FormEvent) {
    event.preventDefault()
    const title = newTitle.trim()
    if (!title) return
    setTasks((current) => [
      ...current,
      { id: Math.max(0, ...current.map((t) => t.id)) + 1, title, status: 'active' },
    ])
    setNewTitle('')
  }

  return (
    <section>
      <form onSubmit={addTask} className="task-form">
        <input
          type="text"
          placeholder="Add a task"
          aria-label="New task title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onToggle={toggleTask} />
        ))}
      </ul>
    </section>
  )
}

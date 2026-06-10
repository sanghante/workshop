import type { Task } from '../data/tasks'

interface TaskItemProps {
  task: Task
  onToggle: (id: number) => void
}

export function TaskItem({ task, onToggle }: TaskItemProps) {
  const isDone = task.status === 'done'
  return (
    <li className={`task-item${isDone ? ' task-item--done' : ''}`}>
      <label>
        <input
          type="checkbox"
          checked={isDone}
          onChange={() => onToggle(task.id)}
        />
        <span>{task.title}</span>
      </label>
    </li>
  )
}

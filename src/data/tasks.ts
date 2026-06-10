export type TaskStatus = 'active' | 'done'

export interface Task {
  id: number
  title: string
  status: TaskStatus
}

export const seedTasks: Task[] = [
  { id: 1, title: 'Review the deployment checklist', status: 'done' },
  { id: 2, title: 'Fix the date formatting in the report header', status: 'active' },
  { id: 3, title: 'Write release notes for v2.4', status: 'active' },
  { id: 4, title: 'Update the onboarding guide', status: 'done' },
  { id: 5, title: 'Investigate the flaky login test', status: 'active' },
  { id: 6, title: 'Archive last quarter\'s dashboards', status: 'done' },
  { id: 7, title: 'Add error handling to the import script', status: 'active' },
]

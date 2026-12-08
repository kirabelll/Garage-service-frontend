import { createFileRoute } from '@tanstack/react-router'
import TaskListPage from '@/features/nextadmin/pages/task-list-page'

export const Route = createFileRoute('/_authenticated/task/list/')({
  component: TaskListPage,
})

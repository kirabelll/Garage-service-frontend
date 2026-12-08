import { createFileRoute } from '@tanstack/react-router'
import TaskKanbanPage from '@/features/nextadmin/pages/task-kanban-page'

export const Route = createFileRoute('/_authenticated/task/kanban/')({
  component: TaskKanbanPage,
})

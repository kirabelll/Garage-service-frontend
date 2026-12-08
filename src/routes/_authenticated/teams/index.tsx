import { createFileRoute } from '@tanstack/react-router'
import TeamsPage from '@/features/nextadmin/pages/teams-page'

export const Route = createFileRoute('/_authenticated/teams/')({
  component: TeamsPage,
})

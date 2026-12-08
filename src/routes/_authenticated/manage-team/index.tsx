import { createFileRoute } from '@tanstack/react-router'
import ManageTeamPage from '@/features/nextadmin/pages/manage-team-page'

export const Route = createFileRoute('/_authenticated/manage-team/')({
  component: ManageTeamPage,
})

import { createFileRoute } from '@tanstack/react-router'
import CrmDashboard from '@/features/nextadmin/dashboards/crm'

export const Route = createFileRoute('/_authenticated/crm/')({
  component: CrmDashboard,
})

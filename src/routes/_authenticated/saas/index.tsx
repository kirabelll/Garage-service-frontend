import { createFileRoute } from '@tanstack/react-router'
import SaasDashboard from '@/features/nextadmin/dashboards/saas'

export const Route = createFileRoute('/_authenticated/saas/')({
  component: SaasDashboard,
})

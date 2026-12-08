import { createFileRoute } from '@tanstack/react-router'
import AnalyticsDashboard from '@/features/nextadmin/dashboards/analytics'

export const Route = createFileRoute('/_authenticated/analytics/')({
  component: AnalyticsDashboard,
})

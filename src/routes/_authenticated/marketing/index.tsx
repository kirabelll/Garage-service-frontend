import { createFileRoute } from '@tanstack/react-router'
import MarketingDashboard from '@/features/nextadmin/dashboards/marketing'

export const Route = createFileRoute('/_authenticated/marketing/')({
  component: MarketingDashboard,
})

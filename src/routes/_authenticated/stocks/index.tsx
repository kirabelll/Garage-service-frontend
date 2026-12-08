import { createFileRoute } from '@tanstack/react-router'
import StocksDashboard from '@/features/nextadmin/dashboards/stocks'

export const Route = createFileRoute('/_authenticated/stocks/')({
  component: StocksDashboard,
})

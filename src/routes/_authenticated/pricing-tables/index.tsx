import { createFileRoute } from '@tanstack/react-router'
import PricingTablesPage from '@/features/nextadmin/pages/pricing-tables-page'

export const Route = createFileRoute('/_authenticated/pricing-tables/')({
  component: PricingTablesPage,
})

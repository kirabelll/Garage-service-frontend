import { createFileRoute } from '@tanstack/react-router'
import BillingAndPlanPage from '@/features/nextadmin/pages/billing-and-plan-page'

export const Route = createFileRoute('/_authenticated/billing-and-plan/')({
  component: BillingAndPlanPage,
})

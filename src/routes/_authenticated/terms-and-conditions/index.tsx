import { createFileRoute } from '@tanstack/react-router'
import { TermsAndConditionsPage } from '@/features/nextadmin/showcase/status-pages'

export const Route = createFileRoute('/_authenticated/terms-and-conditions/')({
  component: TermsAndConditionsPage,
})

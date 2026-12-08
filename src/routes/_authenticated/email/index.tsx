import { createFileRoute } from '@tanstack/react-router'
import EmailPage from '@/features/nextadmin/pages/email-page'

export const Route = createFileRoute('/_authenticated/email/')({
  component: EmailPage,
})

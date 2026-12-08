import { createFileRoute } from '@tanstack/react-router'
import { MailSuccessPage } from '@/features/nextadmin/showcase/status-pages'

export const Route = createFileRoute('/_authenticated/mail-success/')({
  component: MailSuccessPage,
})

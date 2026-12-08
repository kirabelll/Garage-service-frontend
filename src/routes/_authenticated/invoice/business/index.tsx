import { createFileRoute } from '@tanstack/react-router'
import InvoiceBusinessPage from '@/features/nextadmin/pages/invoice-business-page'

export const Route = createFileRoute('/_authenticated/invoice/business/')({
  component: InvoiceBusinessPage,
})

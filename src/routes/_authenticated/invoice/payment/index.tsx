import { createFileRoute } from '@tanstack/react-router'
import InvoicePaymentPage from '@/features/nextadmin/pages/invoice-payment-page'

export const Route = createFileRoute('/_authenticated/invoice/payment/')({
  component: InvoicePaymentPage,
})

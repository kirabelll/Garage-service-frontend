import { createFileRoute } from '@tanstack/react-router'
import { FormLayoutsPage } from '@/features/nextadmin/showcase/forms-pages'

export const Route = createFileRoute('/_authenticated/form-layouts/')({
  component: FormLayoutsPage,
})

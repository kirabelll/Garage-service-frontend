import { createFileRoute } from '@tanstack/react-router'
import { FormElementsPage } from '@/features/nextadmin/showcase/forms-pages'

export const Route = createFileRoute('/_authenticated/form-elements/')({
  component: FormElementsPage,
})

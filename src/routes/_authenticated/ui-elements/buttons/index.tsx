import { createFileRoute } from '@tanstack/react-router'
import { ButtonsShowcasePage } from '@/features/nextadmin/showcase/ui-elements-pages'

export const Route = createFileRoute('/_authenticated/ui-elements/buttons/')({
  component: ButtonsShowcasePage,
})

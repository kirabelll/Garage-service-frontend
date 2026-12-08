import { createFileRoute } from '@tanstack/react-router'
import { AlertsShowcasePage } from '@/features/nextadmin/showcase/ui-elements-pages'

export const Route = createFileRoute('/_authenticated/ui-elements/alerts/')({
  component: AlertsShowcasePage,
})

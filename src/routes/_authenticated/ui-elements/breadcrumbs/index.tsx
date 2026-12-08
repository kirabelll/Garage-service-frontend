import { createFileRoute } from '@tanstack/react-router'
import { BreadcrumbsShowcasePage } from '@/features/nextadmin/showcase/ui-elements-pages'

export const Route = createFileRoute(
  '/_authenticated/ui-elements/breadcrumbs/'
)({
  component: BreadcrumbsShowcasePage,
})

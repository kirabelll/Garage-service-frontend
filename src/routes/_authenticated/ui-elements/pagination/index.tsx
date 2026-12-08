import { createFileRoute } from '@tanstack/react-router'
import { PaginationShowcasePage } from '@/features/nextadmin/showcase/ui-elements-more'

export const Route = createFileRoute(
  '/_authenticated/ui-elements/pagination/'
)({
  component: PaginationShowcasePage,
})

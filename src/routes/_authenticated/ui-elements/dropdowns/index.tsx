import { createFileRoute } from '@tanstack/react-router'
import { DropdownsShowcasePage } from '@/features/nextadmin/showcase/ui-elements-more'

export const Route = createFileRoute('/_authenticated/ui-elements/dropdowns/')({
  component: DropdownsShowcasePage,
})

import { createFileRoute } from '@tanstack/react-router'
import { PopoversShowcasePage } from '@/features/nextadmin/showcase/ui-elements-more'

export const Route = createFileRoute('/_authenticated/ui-elements/popovers/')({
  component: PopoversShowcasePage,
})

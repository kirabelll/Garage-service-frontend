import { createFileRoute } from '@tanstack/react-router'
import { TabsShowcasePage } from '@/features/nextadmin/showcase/ui-elements-more'

export const Route = createFileRoute('/_authenticated/ui-elements/tabs/')({
  component: TabsShowcasePage,
})

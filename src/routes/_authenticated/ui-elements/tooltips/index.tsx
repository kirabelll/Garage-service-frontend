import { createFileRoute } from '@tanstack/react-router'
import { TooltipsShowcasePage } from '@/features/nextadmin/showcase/ui-elements-more'

export const Route = createFileRoute('/_authenticated/ui-elements/tooltips/')({
  component: TooltipsShowcasePage,
})

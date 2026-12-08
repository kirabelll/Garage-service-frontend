import { createFileRoute } from '@tanstack/react-router'
import { ProgressShowcasePage } from '@/features/nextadmin/showcase/ui-elements-more'

export const Route = createFileRoute('/_authenticated/ui-elements/progress/')({
  component: ProgressShowcasePage,
})

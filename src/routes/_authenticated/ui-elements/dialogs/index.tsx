import { createFileRoute } from '@tanstack/react-router'
import { DialogsShowcasePage } from '@/features/nextadmin/showcase/ui-elements-more'

export const Route = createFileRoute('/_authenticated/ui-elements/dialogs/')({
  component: DialogsShowcasePage,
})

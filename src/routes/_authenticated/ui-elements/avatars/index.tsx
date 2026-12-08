import { createFileRoute } from '@tanstack/react-router'
import { AvatarsShowcasePage } from '@/features/nextadmin/showcase/ui-elements-pages'

export const Route = createFileRoute('/_authenticated/ui-elements/avatars/')({
  component: AvatarsShowcasePage,
})

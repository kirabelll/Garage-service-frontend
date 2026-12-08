import { createFileRoute } from '@tanstack/react-router'
import { BadgesShowcasePage } from '@/features/nextadmin/showcase/ui-elements-pages'

export const Route = createFileRoute('/_authenticated/ui-elements/badges/')({
  component: BadgesShowcasePage,
})

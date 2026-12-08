import { createFileRoute } from '@tanstack/react-router'
import { CardsShowcasePage } from '@/features/nextadmin/showcase/ui-elements-pages'

export const Route = createFileRoute('/_authenticated/ui-elements/cards/')({
  component: CardsShowcasePage,
})

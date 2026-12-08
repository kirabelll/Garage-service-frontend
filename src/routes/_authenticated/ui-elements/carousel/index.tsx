import { createFileRoute } from '@tanstack/react-router'
import { CarouselShowcasePage } from '@/features/nextadmin/showcase/ui-elements-more'

export const Route = createFileRoute('/_authenticated/ui-elements/carousel/')({
  component: CarouselShowcasePage,
})

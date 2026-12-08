import { createFileRoute } from '@tanstack/react-router'
import { AccordionShowcasePage } from '@/features/nextadmin/showcase/ui-elements-pages'

export const Route = createFileRoute('/_authenticated/ui-elements/accordion/')({
  component: AccordionShowcasePage,
})

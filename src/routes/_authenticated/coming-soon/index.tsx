import { createFileRoute } from '@tanstack/react-router'
import { ComingSoonPage } from '@/features/nextadmin/showcase/status-pages'

export const Route = createFileRoute('/_authenticated/coming-soon/')({
  component: ComingSoonPage,
})

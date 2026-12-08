import { createFileRoute } from '@tanstack/react-router'
import { MaintenancePage } from '@/features/nextadmin/showcase/status-pages'

export const Route = createFileRoute('/_authenticated/maintenance/')({
  component: MaintenancePage,
})

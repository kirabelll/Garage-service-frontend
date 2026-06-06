import { createFileRoute } from '@tanstack/react-router'
import Page from '@/features/vehicle-status'

export const Route = createFileRoute('/vehicle-status/')({
  component: Page,
})

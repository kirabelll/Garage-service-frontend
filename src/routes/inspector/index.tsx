import { createFileRoute } from '@tanstack/react-router'
import Page from '@/features/inspector'

export const Route = createFileRoute('/inspector/')({
  component: Page,
})

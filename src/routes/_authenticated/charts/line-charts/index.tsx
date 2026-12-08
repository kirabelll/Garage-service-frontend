import { createFileRoute } from '@tanstack/react-router'
import { LineChartsPage } from '@/features/nextadmin/showcase/charts-pages'

export const Route = createFileRoute('/_authenticated/charts/line-charts/')({
  component: LineChartsPage,
})

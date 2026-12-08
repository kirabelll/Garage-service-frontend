import { createFileRoute } from '@tanstack/react-router'
import { BarChartsPage } from '@/features/nextadmin/showcase/charts-pages'

export const Route = createFileRoute('/_authenticated/charts/bar-charts/')({
  component: BarChartsPage,
})

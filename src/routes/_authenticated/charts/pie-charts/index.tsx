import { createFileRoute } from '@tanstack/react-router'
import { PieChartsPage } from '@/features/nextadmin/showcase/charts-pages'

export const Route = createFileRoute('/_authenticated/charts/pie-charts/')({
  component: PieChartsPage,
})

import { createFileRoute } from '@tanstack/react-router'
import { DataTablesPage } from '@/features/nextadmin/showcase/tables-pages'

export const Route = createFileRoute('/_authenticated/tables/data-tables/')({
  component: DataTablesPage,
})

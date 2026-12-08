import { createFileRoute } from '@tanstack/react-router'
import { BasicTablesPage } from '@/features/nextadmin/showcase/tables-pages'

export const Route = createFileRoute('/_authenticated/tables/basic-tables/')({
  component: BasicTablesPage,
})

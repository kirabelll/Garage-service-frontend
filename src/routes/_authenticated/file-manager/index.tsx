import { createFileRoute } from '@tanstack/react-router'
import FileManagerPage from '@/features/nextadmin/pages/file-manager-page'

export const Route = createFileRoute('/_authenticated/file-manager/')({
  component: FileManagerPage,
})

import { createFileRoute } from '@tanstack/react-router'
import ConnectedAppsPage from '@/features/nextadmin/pages/connected-apps-page'

export const Route = createFileRoute('/_authenticated/connected-apps/')({
  component: ConnectedAppsPage,
})

import { useState } from 'react'
import {
  Cloud,
  CreditCard,
  GitBranch,
  Mail,
  MessageSquare,
  Wrench,
} from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { NextAdminShell } from '../components/nextadmin-shell'

interface Integration {
  id: string
  name: string
  category: string
  description: string
  connected: boolean
  icon: typeof MessageSquare
}

const initialIntegrations: Integration[] = [
  {
    id: 'slack',
    name: 'Slack',
    category: 'Messaging',
    description:
      'Send real-time work order status updates and bay alerts to Slack channels.',
    connected: true,
    icon: MessageSquare,
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Developer',
    description:
      'Sync diagnostic firmware releases and telemetry scripts with repositories.',
    connected: true,
    icon: GitBranch,
  },
  {
    id: 'stripe',
    name: 'Stripe',
    category: 'Payments',
    description:
      'Accept card payments, manage subscriptions, and automate invoice receipts.',
    connected: true,
    icon: CreditCard,
  },
  {
    id: 'gdrive',
    name: 'Google Drive',
    category: 'Storage',
    description:
      'Automatically back up inspection photos and exported PDFs to Drive.',
    connected: false,
    icon: Cloud,
  },
  {
    id: 'sendgrid',
    name: 'SendGrid',
    category: 'Email',
    description:
      'Deliver automated maintenance reminders and service confirmations.',
    connected: false,
    icon: Mail,
  },
  {
    id: 'obd-cloud',
    name: 'OBD Telemetry Hub',
    category: 'Diagnostics',
    description:
      'Stream live fault codes directly from connected bay scanners.',
    connected: true,
    icon: Wrench,
  },
]

export default function ConnectedAppsPage() {
  const [apps, setApps] = useState<Integration[]>(initialIntegrations)

  const handleToggle = (id: string) => {
    setApps((prev) =>
      prev.map((app) => {
        if (app.id !== id) return app
        const nextState = !app.connected
        if (nextState) {
          toast.success(`Connected ${app.name}`)
        } else {
          toast.info(`Disconnected ${app.name}`)
        }
        return { ...app, connected: nextState }
      })
    )
  }

  return (
    <NextAdminShell
      title='Connected Apps'
      description='Connect third-party services for messaging, payments, storage, and diagnostics.'
    >
      <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        {apps.map((app) => {
          const Icon = app.icon
          return (
            <Card key={app.id}>
              <CardHeader className='flex flex-row items-start justify-between space-y-0'>
                <div className='flex items-center gap-3'>
                  <div className='bg-muted rounded-lg p-2.5'>
                    <Icon className='h-5 w-5' />
                  </div>
                  <div>
                    <CardTitle className='text-base'>{app.name}</CardTitle>
                    <Badge variant='outline' className='mt-1'>
                      {app.category}
                    </Badge>
                  </div>
                </div>
                <Switch
                  checked={app.connected}
                  onCheckedChange={() => handleToggle(app.id)}
                  aria-label={`Toggle ${app.name}`}
                />
              </CardHeader>
              <CardContent className='space-y-3'>
                <CardDescription>{app.description}</CardDescription>
                <div className='text-xs font-medium'>
                  Status:{' '}
                  <span
                    className={
                      app.connected
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-muted-foreground'
                    }
                  >
                    {app.connected ? 'Connected' : 'Not connected'}
                  </span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </NextAdminShell>
  )
}

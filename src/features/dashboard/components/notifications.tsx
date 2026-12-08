import * as React from 'react'
import {
  AlertTriangle,
  Bell,
  CheckCheck,
  CheckCircle2,
  Info,
  Wrench,
} from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'

interface NotificationItem {
  id: string
  title: string
  description: string
  time: string
  type: 'warning' | 'success' | 'info' | 'service'
  read: boolean
}

const initialNotifications: NotificationItem[] = [
  {
    id: '1',
    title: 'Low Inventory: 5W-30 Synthetic Oil',
    description:
      'Stock dropped below minimum threshold (8 quarts remaining). Reorder recommended.',
    time: '12 minutes ago',
    type: 'warning',
    read: false,
  },
  {
    id: '2',
    title: 'Service Order #SO-4821 Completed',
    description:
      '2022 Toyota Camry brake pad replacement passed quality inspection and is ready for pickup.',
    time: '45 minutes ago',
    type: 'success',
    read: false,
  },
  {
    id: '3',
    title: 'New Appointment Scheduled',
    description:
      'Customer Marcus Vance booked Engine Diagnostics for tomorrow at 09:30 AM.',
    time: '2 hours ago',
    type: 'service',
    read: false,
  },
  {
    id: '4',
    title: 'Monthly Financial Report Ready',
    description:
      'June 2026 Revenue & Invoice Summary PDF is ready for download in Reports.',
    time: 'Yesterday',
    type: 'info',
    read: true,
  },
  {
    id: '5',
    title: 'Bay #3 Lift Maintenance Reminder',
    description:
      'Scheduled hydraulic safety check is due in 3 days.',
    time: '2 days ago',
    type: 'warning',
    read: true,
  },
]

const notificationIconMap = {
  warning: AlertTriangle,
  success: CheckCircle2,
  info: Info,
  service: Wrench,
}

export function Notifications() {
  const [notifications, setNotifications] =
    React.useState<NotificationItem[]>(initialNotifications)
  const [onlyUnread, setOnlyUnread] = React.useState(false)

  const unreadCount = notifications.filter((n) => !n.read).length

  const visibleNotifications = onlyUnread
    ? notifications.filter((n) => !n.read)
    : notifications

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
    toast.success('All notifications marked as read')
  }

  const toggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    )
  }

  return (
    <div className='grid grid-cols-1 gap-4 lg:grid-cols-7'>
      <Card className='col-span-1 lg:col-span-5'>
        <CardHeader className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <div className='flex items-center gap-2'>
              <CardTitle>Recent Notifications</CardTitle>
              {unreadCount > 0 && (
                <Badge variant='default'>{unreadCount} unread</Badge>
              )}
            </div>
            <CardDescription>
              Real-time alerts for service orders, inventory, and appointments.
            </CardDescription>
          </div>
          <div className='flex items-center gap-3'>
            <div className='flex items-center gap-2 text-sm'>
              <Switch
                id='unread-only'
                checked={onlyUnread}
                onCheckedChange={setOnlyUnread}
              />
              <label htmlFor='unread-only' className='cursor-pointer'>
                Unread only
              </label>
            </div>
            <Button
              variant='outline'
              size='sm'
              onClick={markAllRead}
              disabled={unreadCount === 0}
            >
              <CheckCheck className='mr-1 h-4 w-4' />
              Mark all read
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className='space-y-3'>
            {visibleNotifications.length === 0 ? (
              <div className='text-muted-foreground flex flex-col items-center justify-center py-10 text-center text-sm'>
                <Bell className='mb-2 h-8 w-8 opacity-40' />
                No unread notifications.
              </div>
            ) : (
              visibleNotifications.map((item) => {
                const Icon = notificationIconMap[item.type]
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleRead(item.id)}
                    className={`flex cursor-pointer items-start justify-between gap-4 rounded-lg border p-4 transition-colors ${
                      !item.read
                        ? 'bg-muted/50 border-primary/20'
                        : 'hover:bg-muted/30'
                    }`}
                  >
                    <div className='flex items-start gap-3'>
                      <div className='bg-background mt-0.5 rounded-full border p-2'>
                        <Icon className='h-4 w-4' />
                      </div>
                      <div className='space-y-1'>
                        <div className='flex items-center gap-2'>
                          <p className='text-sm leading-none font-medium'>
                            {item.title}
                          </p>
                          {!item.read && (
                            <span className='bg-primary h-2 w-2 rounded-full' />
                          )}
                        </div>
                        <p className='text-muted-foreground text-sm'>
                          {item.description}
                        </p>
                        <p className='text-muted-foreground text-xs'>
                          {item.time}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </CardContent>
      </Card>

      <Card className='col-span-1 lg:col-span-2'>
        <CardHeader>
          <CardTitle>Alert Preferences</CardTitle>
          <CardDescription>
            Quick toggles for dashboard alert channels.
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-4'>
          {[
            {
              id: 'pref-service',
              label: 'Service Order Updates',
              description: 'Status changes & completions',
              defaultChecked: true,
            },
            {
              id: 'pref-stock',
              label: 'Low Stock Alerts',
              description: 'Parts below reorder level',
              defaultChecked: true,
            },
            {
              id: 'pref-bookings',
              label: 'New Appointments',
              description: 'Customer booking alerts',
              defaultChecked: true,
            },
            {
              id: 'pref-reports',
              label: 'Scheduled Reports',
              description: 'Notify when exports finish',
              defaultChecked: false,
            },
          ].map((pref) => (
            <div
              key={pref.id}
              className='flex items-center justify-between gap-2'
            >
              <div className='space-y-0.5'>
                <label
                  htmlFor={pref.id}
                  className='cursor-pointer text-sm font-medium'
                >
                  {pref.label}
                </label>
                <p className='text-muted-foreground text-xs'>
                  {pref.description}
                </p>
              </div>
              <Switch id={pref.id} defaultChecked={pref.defaultChecked} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

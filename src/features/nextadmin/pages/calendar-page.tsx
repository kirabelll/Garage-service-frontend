import { useState } from 'react'
import { format } from 'date-fns'
import { Calendar as CalendarIcon, Clock, MapPin, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { NextAdminShell } from '../components/nextadmin-shell'

interface CalendarEvent {
  id: string
  title: string
  date: Date
  time: string
  location: string
  category: 'meeting' | 'service' | 'deadline'
}

const initialEvents: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Weekly Garage Ops Standup',
    date: new Date(),
    time: '09:30 AM - 10:15 AM',
    location: 'Main Bay Conference Room',
    category: 'meeting',
  },
  {
    id: 'evt-2',
    title: 'Fleet Diagnostic Inspection',
    date: new Date(Date.now() + 86400000),
    time: '01:00 PM - 03:00 PM',
    location: 'Service Bay 3',
    category: 'service',
  },
  {
    id: 'evt-3',
    title: 'Monthly Parts Inventory Audit',
    date: new Date(Date.now() + 86400000 * 3),
    time: '04:00 PM - 05:30 PM',
    location: 'Warehouse B',
    category: 'deadline',
  },
]

const categoryVariant: Record<
  CalendarEvent['category'],
  'default' | 'secondary' | 'destructive'
> = {
  meeting: 'default',
  service: 'secondary',
  deadline: 'destructive',
}

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [time, setTime] = useState('10:00 AM - 11:00 AM')
  const [location, setLocation] = useState('')
  const [category, setCategory] = useState<CalendarEvent['category']>('meeting')

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) {
      toast.error('Please enter an event title.')
      return
    }
    const newEvent: CalendarEvent = {
      id: `evt-${Date.now()}`,
      title: title.trim(),
      date: selectedDate ?? new Date(),
      time: time.trim() || 'All Day',
      location: location.trim() || 'TBD',
      category,
    }
    setEvents((prev) => [newEvent, ...prev])
    setTitle('')
    setLocation('')
    setDialogOpen(false)
    toast.success(`Scheduled "${newEvent.title}" for ${format(newEvent.date, 'PPP')}`)
  }

  return (
    <NextAdminShell
      title='Calendar'
      description='Schedule service bays, team standups, and operational milestones.'
      actions={
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className='mr-2 h-4 w-4' />
              Add Event
            </Button>
          </DialogTrigger>
          <DialogContent>
            <form onSubmit={handleAddEvent}>
              <DialogHeader>
                <DialogTitle>New Calendar Event</DialogTitle>
                <DialogDescription>
                  Create an event on{' '}
                  {selectedDate ? format(selectedDate, 'PPP') : 'today'}.
                </DialogDescription>
              </DialogHeader>
              <div className='grid gap-4 py-4'>
                <div className='grid gap-2'>
                  <Label htmlFor='event-title'>Event Title</Label>
                  <Input
                    id='event-title'
                    placeholder='e.g. Brake System Calibration'
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
                <div className='grid grid-cols-2 gap-3'>
                  <div className='grid gap-2'>
                    <Label htmlFor='event-time'>Time</Label>
                    <Input
                      id='event-time'
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                    />
                  </div>
                  <div className='grid gap-2'>
                    <Label htmlFor='event-category'>Category</Label>
                    <Select
                      value={category}
                      onValueChange={(v) =>
                        setCategory(v as CalendarEvent['category'])
                      }
                    >
                      <SelectTrigger id='event-category'>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='meeting'>Meeting</SelectItem>
                        <SelectItem value='service'>Service</SelectItem>
                        <SelectItem value='deadline'>Deadline</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className='grid gap-2'>
                  <Label htmlFor='event-location'>Location</Label>
                  <Input
                    id='event-location'
                    placeholder='e.g. Service Bay 2'
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  type='button'
                  variant='outline'
                  onClick={() => setDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button type='submit'>Save Event</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      }
    >
      <div className='grid gap-6 lg:grid-cols-12'>
        <Card className='lg:col-span-5'>
          <CardHeader>
            <CardTitle className='flex items-center gap-2 text-base'>
              <CalendarIcon className='h-4 w-4' />
              Monthly View
            </CardTitle>
            <CardDescription>
              Selected:{' '}
              {selectedDate ? format(selectedDate, 'EEEE, MMMM d, yyyy') : 'None'}
            </CardDescription>
          </CardHeader>
          <CardContent className='flex justify-center'>
            <Calendar
              mode='single'
              selected={selectedDate}
              onSelect={setSelectedDate}
              className='rounded-md border'
            />
          </CardContent>
        </Card>

        <Card className='lg:col-span-7'>
          <CardHeader>
            <CardTitle className='text-base'>Upcoming Events</CardTitle>
            <CardDescription>
              {events.length} scheduled item{events.length === 1 ? '' : 's'}
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            {events.map((event) => (
              <div
                key={event.id}
                className='flex flex-col justify-between gap-3 rounded-lg border p-4 sm:flex-row sm:items-center'
              >
                <div className='space-y-1'>
                  <div className='flex items-center gap-2'>
                    <span className='font-medium'>{event.title}</span>
                    <Badge variant={categoryVariant[event.category]}>
                      {event.category}
                    </Badge>
                  </div>
                  <div className='text-muted-foreground flex flex-wrap items-center gap-4 text-xs'>
                    <span className='flex items-center gap-1'>
                      <CalendarIcon className='h-3.5 w-3.5' />
                      {format(event.date, 'MMM d, yyyy')}
                    </span>
                    <span className='flex items-center gap-1'>
                      <Clock className='h-3.5 w-3.5' />
                      {event.time}
                    </span>
                    <span className='flex items-center gap-1'>
                      <MapPin className='h-3.5 w-3.5' />
                      {event.location}
                    </span>
                  </div>
                </div>
                <Button
                  variant='outline'
                  size='sm'
                  onClick={() =>
                    toast.info(`Reminder set for "${event.title}"`)
                  }
                >
                  Remind Me
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </NextAdminShell>
  )
}

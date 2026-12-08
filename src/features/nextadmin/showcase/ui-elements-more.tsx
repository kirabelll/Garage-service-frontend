import * as React from 'react'
import {
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  MoreVertical,
  Pause,
  Play,
  Settings,
  User,
} from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { NextAdminPageShell } from './page-shell'

const carouselSlides = [
  {
    title: 'Real-Time Fleet Diagnostics',
    subtitle: 'Monitor OBD-II health, battery voltage, and service intervals.',
    badge: 'Slide 1 of 3',
    accent: 'from-blue-600/20 via-indigo-500/10 to-transparent',
  },
  {
    title: 'Automated Bay Scheduling',
    subtitle: 'Assign technicians and lift bays with drag-free precision.',
    badge: 'Slide 2 of 3',
    accent: 'from-emerald-600/20 via-teal-500/10 to-transparent',
  },
  {
    title: 'Instant Customer Invoicing',
    subtitle: 'Generate itemized estimates and accept digital approvals.',
    badge: 'Slide 3 of 3',
    accent: 'from-amber-600/20 via-orange-500/10 to-transparent',
  },
]

export function CarouselShowcasePage() {
  const [index, setIndex] = React.useState(0)
  const [autoPlay, setAutoPlay] = React.useState(false)

  React.useEffect(() => {
    if (!autoPlay) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % carouselSlides.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [autoPlay])

  const slide = carouselSlides[index]

  return (
    <NextAdminPageShell
      title='Carousel'
      description='Interactive slide deck with previous/next controls, indicators, and autoplay.'
      breadcrumb={['UI Elements', 'Carousel']}
    >
      <Card className='mx-auto max-w-2xl'>
        <CardHeader className='flex flex-row items-center justify-between'>
          <div>
            <CardTitle>Feature Highlights</CardTitle>
            <CardDescription>
              Interactive Tailwind & React carousel component.
            </CardDescription>
          </div>
          <Button
            variant='outline'
            size='sm'
            onClick={() => setAutoPlay((p) => !p)}
          >
            {autoPlay ? (
              <>
                <Pause className='mr-1.5 h-3.5 w-3.5' /> Pause
              </>
            ) : (
              <>
                <Play className='mr-1.5 h-3.5 w-3.5' /> Autoplay
              </>
            )}
          </Button>
        </CardHeader>
        <CardContent>
          <div
            className={`relative flex min-h-[220px] flex-col justify-between rounded-xl border bg-gradient-to-br p-6 ${slide.accent}`}
          >
            <Badge variant='secondary' className='w-fit'>
              {slide.badge}
            </Badge>
            <div className='space-y-2'>
              <h3 className='text-2xl font-bold'>{slide.title}</h3>
              <p className='text-muted-foreground text-sm'>{slide.subtitle}</p>
            </div>
          </div>
        </CardContent>
        <CardFooter className='justify-between'>
          <Button
            variant='outline'
            size='icon'
            onClick={() =>
              setIndex(
                (prev) =>
                  (prev - 1 + carouselSlides.length) % carouselSlides.length
              )
            }
            aria-label='Previous slide'
          >
            <ChevronLeft className='h-4 w-4' />
          </Button>
          <div className='flex items-center gap-2'>
            {carouselSlides.map((s, idx) => (
              <button
                key={s.title}
                type='button'
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setIndex(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === index
                    ? 'bg-primary w-6'
                    : 'bg-muted-foreground/30 w-2.5'
                }`}
              />
            ))}
          </div>
          <Button
            variant='outline'
            size='icon'
            onClick={() =>
              setIndex((prev) => (prev + 1) % carouselSlides.length)
            }
            aria-label='Next slide'
          >
            <ChevronRight className='h-4 w-4' />
          </Button>
        </CardFooter>
      </Card>
    </NextAdminPageShell>
  )
}

export function DialogsShowcasePage() {
  const [open, setOpen] = React.useState(false)
  const [projectName, setProjectName] = React.useState('Fleet Telemetry v2')

  return (
    <NextAdminPageShell
      title='Dialogs'
      description='Accessible modal dialogs for confirmations and quick forms.'
      breadcrumb={['UI Elements', 'Dialogs']}
    >
      <Card>
        <CardHeader>
          <CardTitle>Modal Dialog Triggers</CardTitle>
          <CardDescription>
            Click a button to open a Dialog overlay.
          </CardDescription>
        </CardHeader>
        <CardContent className='flex flex-wrap gap-3'>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>Edit Workspace Name</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Rename Workspace</DialogTitle>
                <DialogDescription>
                  Update the display name shown across your team dashboard.
                </DialogDescription>
              </DialogHeader>
              <div className='space-y-2 py-2'>
                <Label htmlFor='dialog-ws-name'>Workspace Name</Label>
                <Input
                  id='dialog-ws-name'
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                />
              </div>
              <DialogFooter>
                <Button variant='outline' onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setOpen(false)
                    toast.success(`Renamed workspace to "${projectName}"`)
                  }}
                >
                  Save Changes
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant='destructive'>Confirm Deletion</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Archive This Record?</DialogTitle>
                <DialogDescription>
                  This action moves the record to the archive bin. You can
                  restore it within 30 days.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button
                  variant='destructive'
                  onClick={() => toast.info('Record archived.')}
                >
                  Archive Record
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
    </NextAdminPageShell>
  )
}

export function DropdownsShowcasePage() {
  const [showStatusBar, setShowStatusBar] = React.useState(true)
  const [showActivity, setShowActivity] = React.useState(false)

  return (
    <NextAdminPageShell
      title='Dropdowns'
      description='Action menus and toggleable checkbox items using DropdownMenu.'
      breadcrumb={['UI Elements', 'Dropdowns']}
    >
      <Card>
        <CardHeader>
          <CardTitle>Dropdown Menus</CardTitle>
          <CardDescription>
            Standard action menus and view preference toggles.
          </CardDescription>
        </CardHeader>
        <CardContent className='flex flex-wrap gap-4'>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant='outline'>
                <Settings className='mr-2 h-4 w-4' />
                Account Actions
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className='w-52'>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => toast.info('Profile opened')}>
                <User className='mr-2 h-4 w-4' />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => toast.info('Settings opened')}>
                <Settings className='mr-2 h-4 w-4' />
                Preferences
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant='secondary'>
                <MoreVertical className='mr-2 h-4 w-4' />
                View Options
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className='w-56'>
              <DropdownMenuLabel>Appearance</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem
                checked={showStatusBar}
                onCheckedChange={setShowStatusBar}
              >
                Show Status Bar
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={showActivity}
                onCheckedChange={setShowActivity}
              >
                Show Activity Feed
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardContent>
      </Card>
    </NextAdminPageShell>
  )
}

export function PaginationShowcasePage() {
  const [currentPage, setCurrentPage] = React.useState(3)
  const totalPages = 8

  return (
    <NextAdminPageShell
      title='Pagination'
      description='Interactive page navigation controls with active page highlighting.'
      breadcrumb={['UI Elements', 'Pagination']}
    >
      <Card>
        <CardHeader>
          <CardTitle>Interactive Page Bar</CardTitle>
          <CardDescription>
            Currently viewing page {currentPage} of {totalPages}.
          </CardDescription>
        </CardHeader>
        <CardContent className='flex flex-wrap items-center justify-between gap-4'>
          <div className='flex items-center gap-1'>
            <Button
              variant='outline'
              size='sm'
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft className='mr-1 h-4 w-4' />
              Prev
            </Button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <Button
                key={num}
                size='sm'
                variant={num === currentPage ? 'default' : 'outline'}
                onClick={() => setCurrentPage(num)}
              >
                {num}
              </Button>
            ))}
            <Button
              variant='outline'
              size='sm'
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
              }
            >
              Next
              <ChevronRight className='ml-1 h-4 w-4' />
            </Button>
          </div>
          <Badge variant='secondary'>
            Items {(currentPage - 1) * 10 + 1}–{currentPage * 10} of 80
          </Badge>
        </CardContent>
      </Card>
    </NextAdminPageShell>
  )
}

export function PopoversShowcasePage() {
  return (
    <NextAdminPageShell
      title='Popovers'
      description='Floating content panels anchored to trigger buttons.'
      breadcrumb={['UI Elements', 'Popovers']}
    >
      <Card>
        <CardHeader>
          <CardTitle>Popover Examples</CardTitle>
          <CardDescription>
            Click to open rich interactive popovers.
          </CardDescription>
        </CardHeader>
        <CardContent className='flex flex-wrap gap-4'>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant='outline'>Open Dimensions</Button>
            </PopoverTrigger>
            <PopoverContent className='w-72 space-y-3'>
              <div className='space-y-1'>
                <h4 className='text-sm font-medium'>Widget Dimensions</h4>
                <p className='text-muted-foreground text-xs'>
                  Set the width and height for the chart container.
                </p>
              </div>
              <div className='grid grid-cols-2 gap-2'>
                <div className='space-y-1'>
                  <Label htmlFor='pop-w' className='text-xs'>
                    Width
                  </Label>
                  <Input id='pop-w' defaultValue='100%' className='h-8' />
                </div>
                <div className='space-y-1'>
                  <Label htmlFor='pop-h' className='text-xs'>
                    Height
                  </Label>
                  <Input id='pop-h' defaultValue='320px' className='h-8' />
                </div>
              </div>
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <Button>Quick Help</Button>
            </PopoverTrigger>
            <PopoverContent className='w-72 space-y-2 text-sm'>
              <p className='font-medium'>Keyboard Shortcuts</p>
              <p className='text-muted-foreground text-xs'>
                Press <kbd className='bg-muted rounded px-1.5 py-0.5'>Ctrl</kbd>{' '}
                + <kbd className='bg-muted rounded px-1.5 py-0.5'>K</kbd> to
                open the global command search from any page.
              </p>
            </PopoverContent>
          </Popover>
        </CardContent>
      </Card>
    </NextAdminPageShell>
  )
}

export function ProgressShowcasePage() {
  const [value, setValue] = React.useState(64)

  return (
    <NextAdminPageShell
      title='Progress'
      description='Tailwind progress bars with percentage labels and interactive controls.'
      breadcrumb={['UI Elements', 'Progress']}
    >
      <Card>
        <CardHeader>
          <CardTitle>Progress Indicators</CardTitle>
          <CardDescription>
            Adjust the interactive progress bar or inspect static status bars.
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-6'>
          <div className='space-y-2'>
            <div className='flex items-center justify-between text-sm'>
              <span className='font-medium'>Interactive Upload</span>
              <span className='text-muted-foreground'>{value}%</span>
            </div>
            <div className='bg-secondary h-3 w-full overflow-hidden rounded-full'>
              <div
                className='bg-primary h-full transition-all duration-300'
                style={{ width: `${value}%` }}
              />
            </div>
            <div className='flex gap-2 pt-1'>
              <Button
                size='sm'
                variant='outline'
                onClick={() => setValue((v) => Math.max(0, v - 10))}
              >
                -10%
              </Button>
              <Button
                size='sm'
                variant='outline'
                onClick={() => setValue((v) => Math.min(100, v + 10))}
              >
                +10%
              </Button>
            </div>
          </div>

          <div className='space-y-3'>
            {[
              { label: 'Storage Used', pct: 42, color: 'bg-blue-500' },
              { label: 'Sync Completion', pct: 88, color: 'bg-emerald-500' },
              { label: 'Quota Warning', pct: 92, color: 'bg-amber-500' },
            ].map((bar) => (
              <div key={bar.label} className='space-y-1.5'>
                <div className='flex justify-between text-xs'>
                  <span>{bar.label}</span>
                  <span>{bar.pct}%</span>
                </div>
                <div className='bg-secondary h-2 w-full overflow-hidden rounded-full'>
                  <div
                    className={`h-full rounded-full ${bar.color}`}
                    style={{ width: `${bar.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </NextAdminPageShell>
  )
}

export function TabsShowcasePage() {
  return (
    <NextAdminPageShell
      title='Tabs'
      description='Tabbed content switching built with shadcn/ui Tabs.'
      breadcrumb={['UI Elements', 'Tabs']}
    >
      <Card>
        <CardHeader>
          <CardTitle>Workspace Tabs</CardTitle>
          <CardDescription>
            Switch between overview, team, and billing panels.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue='overview' className='w-full'>
            <TabsList>
              <TabsTrigger value='overview'>Overview</TabsTrigger>
              <TabsTrigger value='team'>Team</TabsTrigger>
              <TabsTrigger value='billing'>Billing</TabsTrigger>
            </TabsList>
            <TabsContent
              value='overview'
              className='text-muted-foreground mt-4 rounded-lg border p-4 text-sm'
            >
              Overview metrics summarize daily active bays, completed work
              orders, and average turnaround time.
            </TabsContent>
            <TabsContent
              value='team'
              className='text-muted-foreground mt-4 rounded-lg border p-4 text-sm'
            >
              14 active technicians and 3 service advisors are currently assigned
              to this location.
            </TabsContent>
            <TabsContent
              value='billing'
              className='text-muted-foreground mt-4 rounded-lg border p-4 text-sm'
            >
              Next invoice ($49.00) is scheduled for January 1, 2027 via
              corporate card ending in 4242.
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </NextAdminPageShell>
  )
}

export function TooltipsShowcasePage() {
  return (
    <NextAdminPageShell
      title='Tooltips'
      description='Contextual hover hints powered by Radix Tooltip.'
      breadcrumb={['UI Elements', 'Tooltips']}
    >
      <Card>
        <CardHeader>
          <CardTitle>Tooltip Placement & Triggers</CardTitle>
          <CardDescription>
            Hover or focus any trigger below to display its tooltip.
          </CardDescription>
        </CardHeader>
        <CardContent className='flex flex-wrap items-center gap-4'>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant='outline'>Top Tooltip</Button>
              </TooltipTrigger>
              <TooltipContent side='top'>
                Displays helpful context above the button
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant='outline'>Bottom Tooltip</Button>
              </TooltipTrigger>
              <TooltipContent side='bottom'>
                Appears below the trigger element
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button size='icon' variant='secondary' aria-label='Help'>
                  <HelpCircle className='h-4 w-4' />
                </Button>
              </TooltipTrigger>
              <TooltipContent side='right'>
                Click to open documentation
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </CardContent>
      </Card>
    </NextAdminPageShell>
  )
}

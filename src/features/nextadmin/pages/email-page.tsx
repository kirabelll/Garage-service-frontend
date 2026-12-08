import { useState } from 'react'
import {
  Archive,
  Inbox,
  Mail,
  PenSquare,
  Reply,
  Send,
  Star,
  Trash2,
} from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { NextAdminShell } from '../components/nextadmin-shell'

type FolderId = 'inbox' | 'starred' | 'sent' | 'archive' | 'trash'

interface EmailItem {
  id: string
  folder: FolderId
  sender: string
  initials: string
  email: string
  subject: string
  preview: string
  body: string
  time: string
  unread: boolean
}

const initialEmails: EmailItem[] = [
  {
    id: 'mail-1',
    folder: 'inbox',
    sender: 'Marcus Vance',
    initials: 'MV',
    email: 'm.vance@apexparts.io',
    subject: 'Q4 OEM Brake Pad Shipment Confirmation',
    preview: 'Your pallet of 120 ceramic brake kits has cleared customs...',
    body: 'Hi Team,\n\nYour pallet of 120 ceramic brake kits has cleared customs and is scheduled for delivery tomorrow morning at 08:30 AM to Warehouse B.\n\nPlease ensure a forklift operator is available at Dock 2.\n\nBest regards,\nMarcus Vance',
    time: '10:24 AM',
    unread: true,
  },
  {
    id: 'mail-2',
    folder: 'inbox',
    sender: 'Elena Rostova',
    initials: 'ER',
    email: 'elena@metrofleet.com',
    subject: 'Fleet Maintenance Contract Renewal',
    preview: 'Attached are the updated service SLA terms for our 45 vans...',
    body: 'Hello,\n\nAttached are the updated service SLA terms for our 45 delivery vans for the upcoming fiscal year. Let us know if you would like to schedule a review call this Thursday.\n\nThanks,\nElena',
    time: 'Yesterday',
    unread: false,
  },
  {
    id: 'mail-3',
    folder: 'starred',
    sender: 'Stripe Billing',
    initials: 'SB',
    email: 'billing@stripe.com',
    subject: 'Monthly Payout Processed ($18,420.00)',
    preview: 'Your scheduled payout has been initiated to bank account ****4821...',
    body: 'Your scheduled payout of $18,420.00 has been initiated to your linked checking account ending in 4821. Funds typically settle within 1-2 business days.',
    time: 'Nov 28',
    unread: false,
  },
  {
    id: 'mail-4',
    folder: 'sent',
    sender: 'Support Desk',
    initials: 'SD',
    email: 'support@garageops.app',
    subject: 'Re: Diagnostic Scanner Firmware v4.2',
    preview: 'We have pushed the latest OBD-II calibration patch to Bay 1...',
    body: 'Hi Alex,\n\nWe have pushed the latest OBD-II calibration patch to Bay 1 and Bay 2 tablets. Please reboot the units after your current session.\n\nRegards,\nSupport Desk',
    time: 'Nov 26',
    unread: false,
  },
]

const folders: { id: FolderId; label: string; icon: typeof Inbox }[] = [
  { id: 'inbox', label: 'Inbox', icon: Inbox },
  { id: 'starred', label: 'Starred', icon: Star },
  { id: 'sent', label: 'Sent', icon: Send },
  { id: 'archive', label: 'Archive', icon: Archive },
  { id: 'trash', label: 'Trash', icon: Trash2 },
]

export default function EmailPage() {
  const [activeFolder, setActiveFolder] = useState<FolderId>('inbox')
  const [emails, setEmails] = useState<EmailItem[]>(initialEmails)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedId, setSelectedId] = useState<string>(initialEmails[0].id)

  const folderEmails = emails.filter(
    (m) =>
      m.folder === activeFolder &&
      (m.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.subject.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const selectedEmail =
    folderEmails.find((m) => m.id === selectedId) ?? folderEmails[0] ?? null

  const handleSelectEmail = (id: string) => {
    setSelectedId(id)
    setEmails((prev) =>
      prev.map((m) => (m.id === id ? { ...m, unread: false } : m))
    )
  }

  return (
    <NextAdminShell
      title='Email'
      description='Manage vendor communications, fleet inquiries, and billing alerts.'
      actions={
        <Button
          onClick={() =>
            toast.success('Compose draft opened — ready to send new message.')
          }
        >
          <PenSquare className='mr-2 h-4 w-4' />
          Compose
        </Button>
      }
    >
      <div className='grid gap-4 lg:grid-cols-12'>
        {/* Folders Sidebar */}
        <Card className='lg:col-span-3'>
          <CardHeader className='pb-3'>
            <CardTitle className='text-sm font-medium'>Folders</CardTitle>
          </CardHeader>
          <CardContent className='space-y-1'>
            {folders.map((folder) => {
              const Icon = folder.icon
              const count = emails.filter((m) => m.folder === folder.id).length
              return (
                <button
                  key={folder.id}
                  type='button'
                  onClick={() => setActiveFolder(folder.id)}
                  className={cn(
                    'flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition-colors',
                    activeFolder === folder.id
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-muted'
                  )}
                >
                  <span className='flex items-center gap-2'>
                    <Icon className='h-4 w-4' />
                    {folder.label}
                  </span>
                  <Badge
                    variant={
                      activeFolder === folder.id ? 'secondary' : 'outline'
                    }
                  >
                    {count}
                  </Badge>
                </button>
              )
            })}
          </CardContent>
        </Card>

        {/* Message List */}
        <Card className='lg:col-span-4'>
          <CardHeader className='space-y-3 pb-3'>
            <CardTitle className='text-sm font-medium capitalize'>
              {activeFolder}
            </CardTitle>
            <Input
              placeholder='Search messages...'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </CardHeader>
          <CardContent className='space-y-2'>
            {folderEmails.length === 0 ? (
              <div className='text-muted-foreground flex flex-col items-center justify-center py-10 text-center text-sm'>
                <Mail className='mb-2 h-8 w-8 opacity-40' />
                No messages in {activeFolder}.
              </div>
            ) : (
              folderEmails.map((mail) => (
                <button
                  key={mail.id}
                  type='button'
                  onClick={() => handleSelectEmail(mail.id)}
                  className={cn(
                    'w-full rounded-lg border p-3 text-left transition-colors',
                    selectedEmail?.id === mail.id
                      ? 'border-primary bg-muted/60'
                      : 'hover:bg-muted/40'
                  )}
                >
                  <div className='flex items-center justify-between gap-2'>
                    <span className='flex items-center gap-2 font-medium'>
                      {mail.unread && (
                        <span className='bg-primary h-2 w-2 rounded-full' />
                      )}
                      {mail.sender}
                    </span>
                    <span className='text-muted-foreground text-xs'>
                      {mail.time}
                    </span>
                  </div>
                  <p className='mt-1 truncate text-sm font-medium'>
                    {mail.subject}
                  </p>
                  <p className='text-muted-foreground mt-0.5 truncate text-xs'>
                    {mail.preview}
                  </p>
                </button>
              ))
            )}
          </CardContent>
        </Card>

        {/* Preview Pane */}
        <Card className='lg:col-span-5'>
          {selectedEmail ? (
            <>
              <CardHeader className='space-y-4'>
                <div className='flex items-start justify-between gap-4'>
                  <div className='flex items-center gap-3'>
                    <Avatar>
                      <AvatarFallback>{selectedEmail.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className='text-base'>
                        {selectedEmail.subject}
                      </CardTitle>
                      <p className='text-muted-foreground text-xs'>
                        From {selectedEmail.sender} &lt;{selectedEmail.email}
                        &gt;
                      </p>
                    </div>
                  </div>
                  <span className='text-muted-foreground text-xs'>
                    {selectedEmail.time}
                  </span>
                </div>
                <Separator />
              </CardHeader>
              <CardContent className='space-y-6'>
                <div className='text-sm leading-relaxed whitespace-pre-line'>
                  {selectedEmail.body}
                </div>
                <div className='flex items-center gap-2'>
                  <Button
                    size='sm'
                    onClick={() =>
                      toast.success(`Reply started to ${selectedEmail.sender}`)
                    }
                  >
                    <Reply className='mr-2 h-4 w-4' />
                    Reply
                  </Button>
                  <Button
                    size='sm'
                    variant='outline'
                    onClick={() => {
                      setEmails((prev) =>
                        prev.map((m) =>
                          m.id === selectedEmail.id
                            ? { ...m, folder: 'archive' }
                            : m
                        )
                      )
                      toast.info('Message moved to Archive')
                    }}
                  >
                    <Archive className='mr-2 h-4 w-4' />
                    Archive
                  </Button>
                </div>
              </CardContent>
            </>
          ) : (
            <CardContent className='text-muted-foreground flex h-64 items-center justify-center text-sm'>
              Select a message to read its contents.
            </CardContent>
          )}
        </Card>
      </div>
    </NextAdminShell>
  )
}

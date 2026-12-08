import { useState } from 'react'
import { Activity, Mail, MapPin, Phone, Save, ShieldCheck } from 'lucide-react'
import { toast } from 'sonner'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { NextAdminShell } from '../components/nextadmin-shell'

const activityFeed = [
  {
    id: 'act-1',
    action: 'Approved Work Order #WO-4821',
    detail: '2022 Ford Transit — Transmission Flush & Filter',
    time: '25 minutes ago',
  },
  {
    id: 'act-2',
    action: 'Updated Bay 2 Calibration Schedule',
    detail: 'Assigned lead technician David Kim',
    time: '2 hours ago',
  },
  {
    id: 'act-3',
    action: 'Exported Monthly Revenue Statement',
    detail: 'Downloaded PDF invoice summary for November',
    time: 'Yesterday at 4:40 PM',
  },
]

export default function ProfilePage() {
  const [name, setName] = useState('Alex Morgan')
  const [role, setRole] = useState('Service Operations Director')
  const [email, setEmail] = useState('alex.morgan@garageops.app')
  const [phone, setPhone] = useState('+1 (555) 234-8910')
  const [location, setLocation] = useState('Austin, TX')
  const [bio, setBio] = useState(
    'Leading multi-bay automotive diagnostics, fleet SLA operations, and technician enablement across 3 regional service hubs.'
  )

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Profile details updated successfully.')
  }

  return (
    <NextAdminShell
      title='Profile'
      description='View your public workspace profile, recent activity, and personal details.'
    >
      {/* Profile Banner */}
      <Card className='overflow-hidden'>
        <div className='from-primary/20 via-primary/10 to-background h-28 bg-gradient-to-r' />
        <CardContent className='-mt-12 flex flex-col gap-4 pb-6 sm:flex-row sm:items-end sm:justify-between'>
          <div className='flex flex-col gap-4 sm:flex-row sm:items-end'>
            <Avatar className='border-background h-24 w-24 border-4'>
              <AvatarFallback className='text-2xl font-bold'>AM</AvatarFallback>
            </Avatar>
            <div className='space-y-1'>
              <div className='flex items-center gap-2'>
                <h2 className='text-xl font-bold'>{name}</h2>
                <Badge variant='secondary' className='gap-1'>
                  <ShieldCheck className='h-3 w-3' />
                  Admin
                </Badge>
              </div>
              <p className='text-muted-foreground text-sm'>{role}</p>
              <div className='text-muted-foreground flex flex-wrap gap-4 pt-1 text-xs'>
                <span className='flex items-center gap-1'>
                  <Mail className='h-3.5 w-3.5' />
                  {email}
                </span>
                <span className='flex items-center gap-1'>
                  <Phone className='h-3.5 w-3.5' />
                  {phone}
                </span>
                <span className='flex items-center gap-1'>
                  <MapPin className='h-3.5 w-3.5' />
                  {location}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className='grid gap-6 lg:grid-cols-12'>
        {/* Quick Edit Form */}
        <Card className='lg:col-span-7'>
          <CardHeader>
            <CardTitle className='text-base'>Quick Edit Profile</CardTitle>
            <CardDescription>
              Update your display name, contact information, and bio.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className='space-y-4'>
              <div className='grid gap-4 sm:grid-cols-2'>
                <div className='grid gap-2'>
                  <Label htmlFor='profile-name'>Full Name</Label>
                  <Input
                    id='profile-name'
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className='grid gap-2'>
                  <Label htmlFor='profile-role'>Job Title</Label>
                  <Input
                    id='profile-role'
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  />
                </div>
              </div>
              <div className='grid gap-4 sm:grid-cols-2'>
                <div className='grid gap-2'>
                  <Label htmlFor='profile-email'>Email</Label>
                  <Input
                    id='profile-email'
                    type='email'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className='grid gap-2'>
                  <Label htmlFor='profile-phone'>Phone</Label>
                  <Input
                    id='profile-phone'
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>
              <div className='grid gap-2'>
                <Label htmlFor='profile-location'>Location</Label>
                <Input
                  id='profile-location'
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
              <div className='grid gap-2'>
                <Label htmlFor='profile-bio'>Bio</Label>
                <Textarea
                  id='profile-bio'
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </div>
              <Button type='submit'>
                <Save className='mr-2 h-4 w-4' />
                Save Changes
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Activity Feed */}
        <Card className='lg:col-span-5'>
          <CardHeader>
            <CardTitle className='flex items-center gap-2 text-base'>
              <Activity className='h-4 w-4' />
              Recent Activity
            </CardTitle>
            <CardDescription>Latest actions across your account</CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            {activityFeed.map((item, idx) => (
              <div key={item.id} className='space-y-3'>
                <div className='space-y-1'>
                  <p className='text-sm font-medium'>{item.action}</p>
                  <p className='text-muted-foreground text-xs'>{item.detail}</p>
                  <p className='text-muted-foreground text-[11px]'>{item.time}</p>
                </div>
                {idx < activityFeed.length - 1 && <Separator />}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </NextAdminShell>
  )
}

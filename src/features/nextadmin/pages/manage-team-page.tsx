import { useState } from 'react'
import { Trash2, UserPlus } from 'lucide-react'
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { NextAdminShell } from '../components/nextadmin-shell'

type Role = 'Admin' | 'Manager' | 'Technician' | 'Viewer'

interface Member {
  id: string
  name: string
  initials: string
  email: string
  role: Role
  status: 'Active' | 'Invited'
}

const initialMembers: Member[] = [
  {
    id: 'mem-1',
    name: 'Alex Morgan',
    initials: 'AM',
    email: 'alex.morgan@garageops.app',
    role: 'Admin',
    status: 'Active',
  },
  {
    id: 'mem-2',
    name: 'Sarah Chen',
    initials: 'SC',
    email: 'sarah.chen@garageops.app',
    role: 'Manager',
    status: 'Active',
  },
  {
    id: 'mem-3',
    name: 'David Kim',
    initials: 'DK',
    email: 'david.kim@garageops.app',
    role: 'Technician',
    status: 'Active',
  },
  {
    id: 'mem-4',
    name: 'Elena Rostova',
    initials: 'ER',
    email: 'elena.r@garageops.app',
    role: 'Viewer',
    status: 'Invited',
  },
]

export default function ManageTeamPage() {
  const [members, setMembers] = useState<Member[]>(initialMembers)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [inviteName, setInviteName] = useState('')
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState<Role>('Technician')

  const handleRoleChange = (id: string, role: Role) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, role } : m))
    )
    toast.success(`Updated role to ${role}`)
  }

  const handleRemove = (member: Member) => {
    setMembers((prev) => prev.filter((m) => m.id !== member.id))
    toast.info(`Removed ${member.name} from the team`)
  }

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inviteName.trim() || !inviteEmail.trim()) {
      toast.error('Please enter both name and email.')
      return
    }
    const initials = inviteName
      .trim()
      .split(/\s+/)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .slice(0, 2)
      .join('')
    const newMember: Member = {
      id: `mem-${Date.now()}`,
      name: inviteName.trim(),
      initials: initials || 'TM',
      email: inviteEmail.trim(),
      role: inviteRole,
      status: 'Invited',
    }
    setMembers((prev) => [newMember, ...prev])
    setInviteName('')
    setInviteEmail('')
    setDialogOpen(false)
    toast.success(`Invitation sent to ${newMember.email}`)
  }

  return (
    <NextAdminShell
      title='Manage Team'
      description='Control workspace access, assign roles, and invite new staff.'
      actions={
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className='mr-2 h-4 w-4' />
              Invite Member
            </Button>
          </DialogTrigger>
          <DialogContent>
            <form onSubmit={handleInvite}>
              <DialogHeader>
                <DialogTitle>Invite Team Member</DialogTitle>
                <DialogDescription>
                  Send an email invitation to join your GarageOps workspace.
                </DialogDescription>
              </DialogHeader>
              <div className='grid gap-4 py-4'>
                <div className='grid gap-2'>
                  <Label htmlFor='invite-name'>Full Name</Label>
                  <Input
                    id='invite-name'
                    placeholder='e.g. Jordan Patel'
                    value={inviteName}
                    onChange={(e) => setInviteName(e.target.value)}
                  />
                </div>
                <div className='grid gap-2'>
                  <Label htmlFor='invite-email'>Email Address</Label>
                  <Input
                    id='invite-email'
                    type='email'
                    placeholder='jordan@garageops.app'
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                  />
                </div>
                <div className='grid gap-2'>
                  <Label htmlFor='invite-role'>Role</Label>
                  <Select
                    value={inviteRole}
                    onValueChange={(v) => setInviteRole(v as Role)}
                  >
                    <SelectTrigger id='invite-role'>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='Admin'>Admin</SelectItem>
                      <SelectItem value='Manager'>Manager</SelectItem>
                      <SelectItem value='Technician'>Technician</SelectItem>
                      <SelectItem value='Viewer'>Viewer</SelectItem>
                    </SelectContent>
                  </Select>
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
                <Button type='submit'>Send Invite</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      }
    >
      <Card>
        <CardHeader>
          <CardTitle className='text-base'>Team Members</CardTitle>
          <CardDescription>
            {members.length} member{members.length === 1 ? '' : 's'} in this
            workspace
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Member</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className='text-right'>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map((member) => (
                <TableRow key={member.id}>
                  <TableCell>
                    <div className='flex items-center gap-3'>
                      <Avatar className='h-8 w-8'>
                        <AvatarFallback>{member.initials}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className='font-medium'>{member.name}</p>
                        <p className='text-muted-foreground text-xs'>
                          {member.email}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        member.status === 'Active' ? 'secondary' : 'outline'
                      }
                    >
                      {member.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Select
                      value={member.role}
                      onValueChange={(v) =>
                        handleRoleChange(member.id, v as Role)
                      }
                    >
                      <SelectTrigger className='w-32'>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='Admin'>Admin</SelectItem>
                        <SelectItem value='Manager'>Manager</SelectItem>
                        <SelectItem value='Technician'>Technician</SelectItem>
                        <SelectItem value='Viewer'>Viewer</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className='text-right'>
                    <Button
                      variant='ghost'
                      size='icon'
                      aria-label={`Remove ${member.name}`}
                      onClick={() => handleRemove(member)}
                    >
                      <Trash2 className='text-destructive h-4 w-4' />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </NextAdminShell>
  )
}

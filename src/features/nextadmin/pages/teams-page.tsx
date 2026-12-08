import { FolderKanban, Plus, Users } from 'lucide-react'
import { toast } from 'sonner'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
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
import { NextAdminShell } from '../components/nextadmin-shell'

const teams = [
  {
    id: 'team-1',
    name: 'Diagnostics & OBD-II',
    description: 'Electrical troubleshooting, ECU flashing, and telemetry.',
    projects: 12,
    members: ['AM', 'DK', 'SC', 'JP'],
  },
  {
    id: 'team-2',
    name: 'Heavy Fleet Maintenance',
    description: 'Scheduled preventative maintenance for commercial vans.',
    projects: 19,
    members: ['ER', 'DK', 'MT'],
  },
  {
    id: 'team-3',
    name: 'Parts & Procurement',
    description: 'OEM supplier sourcing, inventory audits, and warranty claims.',
    projects: 8,
    members: ['SC', 'MV', 'AL', 'KR', 'BW'],
  },
  {
    id: 'team-4',
    name: 'Customer Experience',
    description: 'Service bay scheduling, digital estimates, and follow-ups.',
    projects: 15,
    members: ['AM', 'ER'],
  },
]

export default function TeamsPage() {
  return (
    <NextAdminShell
      title='Teams'
      description='Browse functional departments, active projects, and team rosters.'
      actions={
        <Button
          onClick={() =>
            toast.info('Create team modal triggered — configure new squad.')
          }
        >
          <Plus className='mr-2 h-4 w-4' />
          New Team
        </Button>
      }
    >
      <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        {teams.map((team) => (
          <Card key={team.id} className='flex flex-col justify-between'>
            <CardHeader>
              <div className='flex items-center justify-between'>
                <CardTitle className='text-base'>{team.name}</CardTitle>
                <Badge variant='secondary' className='gap-1'>
                  <FolderKanban className='h-3 w-3' />
                  {team.projects} projects
                </Badge>
              </div>
              <CardDescription>{team.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className='flex items-center justify-between'>
                <div className='flex -space-x-2'>
                  {team.members.map((initials) => (
                    <Avatar
                      key={initials}
                      className='border-background h-8 w-8 border-2'
                    >
                      <AvatarFallback className='text-xs'>
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                </div>
                <span className='text-muted-foreground flex items-center gap-1 text-xs'>
                  <Users className='h-3.5 w-3.5' />
                  {team.members.length} members
                </span>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                variant='outline'
                className='w-full'
                onClick={() => toast.info(`Viewing ${team.name} directory`)}
              >
                View Team
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </NextAdminShell>
  )
}

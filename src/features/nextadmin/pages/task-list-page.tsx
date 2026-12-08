import { useState } from 'react'
import { Plus } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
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

type TaskStatus = 'pending' | 'in_progress' | 'completed'
type TaskPriority = 'low' | 'medium' | 'high'

interface TaskRow {
  id: string
  title: string
  assignee: string
  dueDate: string
  priority: TaskPriority
  status: TaskStatus
}

const initialRows: TaskRow[] = [
  {
    id: 'TSK-101',
    title: 'Verify torque specs on Bay 2 tire balancer',
    assignee: 'David Kim',
    dueDate: 'Dec 03, 2025',
    priority: 'high',
    status: 'in_progress',
  },
  {
    id: 'TSK-102',
    title: 'Send fleet maintenance quote to Metro Logistics',
    assignee: 'Sarah Chen',
    dueDate: 'Dec 04, 2025',
    priority: 'medium',
    status: 'pending',
  },
  {
    id: 'TSK-103',
    title: 'Reconcile November parts supplier invoices',
    assignee: 'Alex Morgan',
    dueDate: 'Dec 01, 2025',
    priority: 'low',
    status: 'completed',
  },
  {
    id: 'TSK-104',
    title: 'Update OBD-II diagnostic tablet firmware',
    assignee: 'Elena Rostova',
    dueDate: 'Dec 05, 2025',
    priority: 'high',
    status: 'pending',
  },
]

const priorityBadge: Record<
  TaskPriority,
  'outline' | 'secondary' | 'destructive'
> = {
  low: 'outline',
  medium: 'secondary',
  high: 'destructive',
}

export default function TaskListPage() {
  const [tasks, setTasks] = useState<TaskRow[]>(initialRows)
  const [statusFilter, setStatusFilter] = useState<'all' | TaskStatus>('all')
  const [newTaskTitle, setNewTaskTitle] = useState('')

  const filteredTasks = tasks.filter((t) =>
    statusFilter === 'all' ? true : t.status === statusFilter
  )

  const toggleCompleted = (id: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task
        const nextStatus: TaskStatus =
          task.status === 'completed' ? 'pending' : 'completed'
        toast.info(
          nextStatus === 'completed'
            ? `Marked ${task.id} as completed`
            : `Reopened ${task.id}`
        )
        return { ...task, status: nextStatus }
      })
    )
  }

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTaskTitle.trim()) return
    const item: TaskRow = {
      id: `TSK-${105 + tasks.length}`,
      title: newTaskTitle.trim(),
      assignee: 'Alex Morgan',
      dueDate: 'Dec 08, 2025',
      priority: 'medium',
      status: 'pending',
    }
    setTasks((prev) => [item, ...prev])
    setNewTaskTitle('')
    toast.success(`Added ${item.id}`)
  }

  return (
    <NextAdminShell
      title='Task List'
      description='Filter, prioritize, and check off operational tasks.'
    >
      <Card>
        <CardHeader className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <CardTitle className='text-base'>All Tasks</CardTitle>
            <CardDescription>
              {filteredTasks.length} task{filteredTasks.length === 1 ? '' : 's'}{' '}
              shown
            </CardDescription>
          </div>
          <div className='flex flex-wrap items-center gap-2'>
            <form onSubmit={handleQuickAdd} className='flex items-center gap-2'>
              <Input
                placeholder='Quick add task...'
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                className='w-48 sm:w-64'
              />
              <Button type='submit' size='sm'>
                <Plus className='mr-1 h-4 w-4' />
                Add
              </Button>
            </form>
            <Select
              value={statusFilter}
              onValueChange={(v) => setStatusFilter(v as 'all' | TaskStatus)}
            >
              <SelectTrigger className='w-36'>
                <SelectValue placeholder='Status' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>All Statuses</SelectItem>
                <SelectItem value='pending'>Pending</SelectItem>
                <SelectItem value='in_progress'>In Progress</SelectItem>
                <SelectItem value='completed'>Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className='w-10'>Done</TableHead>
                <TableHead>ID</TableHead>
                <TableHead>Task</TableHead>
                <TableHead>Assignee</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className='text-right'>Due Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTasks.map((task) => {
                const isDone = task.status === 'completed'
                return (
                  <TableRow key={task.id}>
                    <TableCell>
                      <Checkbox
                        checked={isDone}
                        onCheckedChange={() => toggleCompleted(task.id)}
                        aria-label={`Toggle ${task.id}`}
                      />
                    </TableCell>
                    <TableCell className='text-muted-foreground font-mono text-xs'>
                      {task.id}
                    </TableCell>
                    <TableCell
                      className={cn(
                        'font-medium',
                        isDone && 'text-muted-foreground line-through'
                      )}
                    >
                      {task.title}
                    </TableCell>
                    <TableCell>{task.assignee}</TableCell>
                    <TableCell>
                      <Badge variant={priorityBadge[task.priority]}>
                        {task.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={isDone ? 'default' : 'outline'}>
                        {task.status.replace('_', ' ')}
                      </Badge>
                    </TableCell>
                    <TableCell className='text-muted-foreground text-right'>
                      {task.dueDate}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </NextAdminShell>
  )
}

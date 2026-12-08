import { useState } from 'react'
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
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

type ColumnId = 'todo' | 'in_progress' | 'done'

interface KanbanTask {
  id: string
  title: string
  tag: string
  priority: 'low' | 'medium' | 'high'
  assignee: string
  column: ColumnId
}

const columns: { id: ColumnId; title: string }[] = [
  { id: 'todo', title: 'To Do' },
  { id: 'in_progress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
]

const initialTasks: KanbanTask[] = [
  {
    id: 'kb-1',
    title: 'Inspect hydraulic lift sensors in Bay 1',
    tag: 'Safety',
    priority: 'high',
    assignee: 'DK',
    column: 'todo',
  },
  {
    id: 'kb-2',
    title: 'Order synthetic 5W-30 oil drums',
    tag: 'Inventory',
    priority: 'medium',
    assignee: 'SC',
    column: 'todo',
  },
  {
    id: 'kb-3',
    title: 'Replace alternator on Fleet Van #14',
    tag: 'Repair',
    priority: 'high',
    assignee: 'AM',
    column: 'in_progress',
  },
  {
    id: 'kb-4',
    title: 'Calibrate wheel alignment laser rig',
    tag: 'Equipment',
    priority: 'medium',
    assignee: 'ER',
    column: 'in_progress',
  },
  {
    id: 'kb-5',
    title: 'Complete Q4 EPA waste oil compliance log',
    tag: 'Compliance',
    priority: 'low',
    assignee: 'SC',
    column: 'done',
  },
]

const priorityVariant: Record<
  KanbanTask['priority'],
  'outline' | 'secondary' | 'destructive'
> = {
  low: 'outline',
  medium: 'secondary',
  high: 'destructive',
}

const columnOrder: ColumnId[] = ['todo', 'in_progress', 'done']

export default function TaskKanbanPage() {
  const [tasks, setTasks] = useState<KanbanTask[]>(initialTasks)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [tag, setTag] = useState('Operations')
  const [priority, setPriority] = useState<KanbanTask['priority']>('medium')

  const moveTask = (id: string, direction: -1 | 1) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task
        const currentIndex = columnOrder.indexOf(task.column)
        const nextIndex = currentIndex + direction
        if (nextIndex < 0 || nextIndex >= columnOrder.length) return task
        const nextColumn = columnOrder[nextIndex]
        toast.info(
          `Moved "${task.title}" to ${columns[nextIndex].title}`
        )
        return { ...task, column: nextColumn }
      })
    )
  }

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) {
      toast.error('Please enter a task title.')
      return
    }
    const newTask: KanbanTask = {
      id: `kb-${Date.now()}`,
      title: title.trim(),
      tag: tag.trim() || 'General',
      priority,
      assignee: 'AM',
      column: 'todo',
    }
    setTasks((prev) => [newTask, ...prev])
    setTitle('')
    setDialogOpen(false)
    toast.success(`Added "${newTask.title}" to To Do`)
  }

  return (
    <NextAdminShell
      title='Task Kanban'
      description='Track workshop tasks across To Do, In Progress, and Done.'
      actions={
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className='mr-2 h-4 w-4' />
              Add Task
            </Button>
          </DialogTrigger>
          <DialogContent>
            <form onSubmit={handleAddTask}>
              <DialogHeader>
                <DialogTitle>Create Kanban Task</DialogTitle>
                <DialogDescription>
                  New tasks are added to the To Do column.
                </DialogDescription>
              </DialogHeader>
              <div className='grid gap-4 py-4'>
                <div className='grid gap-2'>
                  <Label htmlFor='kanban-title'>Task Title</Label>
                  <Input
                    id='kanban-title'
                    placeholder='e.g. Diagnose AC compressor on Unit 09'
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
                <div className='grid grid-cols-2 gap-3'>
                  <div className='grid gap-2'>
                    <Label htmlFor='kanban-tag'>Tag</Label>
                    <Input
                      id='kanban-tag'
                      value={tag}
                      onChange={(e) => setTag(e.target.value)}
                    />
                  </div>
                  <div className='grid gap-2'>
                    <Label htmlFor='kanban-priority'>Priority</Label>
                    <Select
                      value={priority}
                      onValueChange={(v) =>
                        setPriority(v as KanbanTask['priority'])
                      }
                    >
                      <SelectTrigger id='kanban-priority'>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='low'>Low</SelectItem>
                        <SelectItem value='medium'>Medium</SelectItem>
                        <SelectItem value='high'>High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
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
                <Button type='submit'>Create Task</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      }
    >
      <div className='grid gap-6 md:grid-cols-3'>
        {columns.map((col, colIndex) => {
          const columnTasks = tasks.filter((t) => t.column === col.id)
          return (
            <Card key={col.id} className='bg-muted/30'>
              <CardHeader className='flex flex-row items-center justify-between pb-3'>
                <CardTitle className='text-sm font-semibold'>
                  {col.title}
                </CardTitle>
                <Badge variant='secondary'>{columnTasks.length}</Badge>
              </CardHeader>
              <CardContent className='space-y-3'>
                {columnTasks.map((task) => (
                  <Card key={task.id}>
                    <CardContent className='space-y-3 pt-4'>
                      <div className='flex items-center justify-between gap-2'>
                        <Badge variant='outline'>{task.tag}</Badge>
                        <Badge variant={priorityVariant[task.priority]}>
                          {task.priority}
                        </Badge>
                      </div>
                      <p className='text-sm font-medium'>{task.title}</p>
                      <div className='flex items-center justify-between pt-1'>
                        <Avatar className='h-6 w-6'>
                          <AvatarFallback className='text-[10px]'>
                            {task.assignee}
                          </AvatarFallback>
                        </Avatar>
                        <div className='flex items-center gap-1'>
                          <Button
                            variant='ghost'
                            size='icon'
                            className='h-7 w-7'
                            disabled={colIndex === 0}
                            aria-label='Move task left'
                            onClick={() => moveTask(task.id, -1)}
                          >
                            <ArrowLeft className='h-3.5 w-3.5' />
                          </Button>
                          <Button
                            variant='ghost'
                            size='icon'
                            className='h-7 w-7'
                            disabled={colIndex === columns.length - 1}
                            aria-label='Move task right'
                            onClick={() => moveTask(task.id, 1)}
                          >
                            <ArrowRight className='h-3.5 w-3.5' />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </NextAdminShell>
  )
}

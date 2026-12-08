import { useState } from 'react'
import {
  Download,
  FileArchive,
  FileImage,
  FileSpreadsheet,
  FileText,
  Folder,
  HardDrive,
  Trash2,
  Upload,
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { NextAdminShell } from '../components/nextadmin-shell'

interface FileItem {
  id: string
  name: string
  type: 'pdf' | 'sheet' | 'image' | 'archive'
  size: string
  updatedAt: string
  owner: string
}

const storageStats = [
  { label: 'Documents', used: '18.4 GB', percent: 46, icon: FileText },
  { label: 'Inspection Photos', used: '12.2 GB', percent: 31, icon: FileImage },
  { label: 'Diagnostic Logs', used: '6.8 GB', percent: 17, icon: FileArchive },
  { label: 'Available Space', used: '22.6 GB', percent: 38, icon: HardDrive },
]

const folders = [
  { name: 'Service Manuals', files: 42, size: '4.8 GB' },
  { name: 'Customer Invoices', files: 318, size: '2.1 GB' },
  { name: 'Vehicle Inspections', files: 194, size: '9.6 GB' },
  { name: 'Vendor Contracts', files: 27, size: '840 MB' },
]

const initialFiles: FileItem[] = [
  {
    id: 'file-1',
    name: 'Q4_Parts_Inventory_Report.xlsx',
    type: 'sheet',
    size: '2.4 MB',
    updatedAt: 'Today, 09:15 AM',
    owner: 'Alex Morgan',
  },
  {
    id: 'file-2',
    name: '2025_OBD_Diagnostic_Protocol.pdf',
    type: 'pdf',
    size: '8.1 MB',
    updatedAt: 'Yesterday',
    owner: 'Sarah Chen',
  },
  {
    id: 'file-3',
    name: 'Bay_3_Lift_Inspection_Photo.jpg',
    type: 'image',
    size: '4.7 MB',
    updatedAt: 'Nov 28, 2025',
    owner: 'David Kim',
  },
  {
    id: 'file-4',
    name: 'Fleet_Telemetry_Backup.zip',
    type: 'archive',
    size: '64.0 MB',
    updatedAt: 'Nov 25, 2025',
    owner: 'System Bot',
  },
]

const fileIconMap = {
  pdf: FileText,
  sheet: FileSpreadsheet,
  image: FileImage,
  archive: FileArchive,
}

export default function FileManagerPage() {
  const [files, setFiles] = useState<FileItem[]>(initialFiles)

  const handleDelete = (file: FileItem) => {
    setFiles((prev) => prev.filter((f) => f.id !== file.id))
    toast.success(`Deleted ${file.name}`)
  }

  return (
    <NextAdminShell
      title='File Manager'
      description='Organize service manuals, inspection media, and exported reports.'
      actions={
        <Button
          onClick={() =>
            toast.info('File upload dialog triggered — select files to upload.')
          }
        >
          <Upload className='mr-2 h-4 w-4' />
          Upload File
        </Button>
      }
    >
      {/* Storage Usage Cards */}
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {storageStats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label}>
              <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                <CardTitle className='text-sm font-medium'>
                  {stat.label}
                </CardTitle>
                <Icon className='text-muted-foreground h-4 w-4' />
              </CardHeader>
              <CardContent className='space-y-2'>
                <div className='text-2xl font-bold'>{stat.used}</div>
                <div className='bg-muted h-2 w-full overflow-hidden rounded-full'>
                  <div
                    className='bg-primary h-full rounded-full'
                    style={{ width: `${stat.percent}%` }}
                  />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Folders Grid */}
      <div className='space-y-3'>
        <h2 className='text-base font-semibold'>Folders</h2>
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {folders.map((folder) => (
            <Card
              key={folder.name}
              className='hover:border-primary/50 cursor-pointer transition-colors'
              onClick={() => toast.info(`Opened folder "${folder.name}"`)}
            >
              <CardContent className='flex items-center gap-3 pt-6'>
                <div className='bg-primary/10 text-primary rounded-lg p-2.5'>
                  <Folder className='h-5 w-5' />
                </div>
                <div>
                  <p className='font-medium'>{folder.name}</p>
                  <p className='text-muted-foreground text-xs'>
                    {folder.files} files · {folder.size}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Files Table */}
      <Card>
        <CardHeader>
          <CardTitle className='text-base'>Recent Files</CardTitle>
          <CardDescription>
            Quickly download or remove recently modified assets.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Last Modified</TableHead>
                <TableHead className='text-right'>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {files.map((file) => {
                const Icon = fileIconMap[file.type]
                return (
                  <TableRow key={file.id}>
                    <TableCell className='font-medium'>
                      <div className='flex items-center gap-2'>
                        <Icon className='text-muted-foreground h-4 w-4' />
                        <span>{file.name}</span>
                        <Badge variant='outline' className='uppercase'>
                          {file.type}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>{file.owner}</TableCell>
                    <TableCell>{file.size}</TableCell>
                    <TableCell className='text-muted-foreground'>
                      {file.updatedAt}
                    </TableCell>
                    <TableCell className='text-right'>
                      <div className='flex justify-end gap-1'>
                        <Button
                          variant='ghost'
                          size='icon'
                          aria-label={`Download ${file.name}`}
                          onClick={() =>
                            toast.success(`Downloading ${file.name}...`)
                          }
                        >
                          <Download className='h-4 w-4' />
                        </Button>
                        <Button
                          variant='ghost'
                          size='icon'
                          aria-label={`Delete ${file.name}`}
                          onClick={() => handleDelete(file)}
                        >
                          <Trash2 className='text-destructive h-4 w-4' />
                        </Button>
                      </div>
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

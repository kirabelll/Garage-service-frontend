import * as React from 'react'
import {
  Activity,
  Bot,
  Clock,
  Coins,
  Cpu,
  Send,
  Sparkles,
  Zap,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Label,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from 'recharts'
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
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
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
import { Textarea } from '@/components/ui/textarea'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'

const usageDataByRange = {
  '7d': [
    { day: 'Mon', inputTokens: 42000, outputTokens: 28000 },
    { day: 'Tue', inputTokens: 51000, outputTokens: 34000 },
    { day: 'Wed', inputTokens: 48500, outputTokens: 31200 },
    { day: 'Thu', inputTokens: 63000, outputTokens: 41500 },
    { day: 'Fri', inputTokens: 59000, outputTokens: 38900 },
    { day: 'Sat', inputTokens: 37000, outputTokens: 24000 },
    { day: 'Sun', inputTokens: 31000, outputTokens: 19800 },
  ],
  '30d': [
    { day: 'Wk 1', inputTokens: 210000, outputTokens: 142000 },
    { day: 'Wk 2', inputTokens: 248000, outputTokens: 168000 },
    { day: 'Wk 3', inputTokens: 289000, outputTokens: 195000 },
    { day: 'Wk 4', inputTokens: 331500, outputTokens: 217400 },
  ],
  '90d': [
    { day: 'Month 1', inputTokens: 820000, outputTokens: 540000 },
    { day: 'Month 2', inputTokens: 960000, outputTokens: 645000 },
    { day: 'Month 3', inputTokens: 1078500, outputTokens: 722400 },
  ],
}

const tokenChartConfig = {
  inputTokens: {
    label: 'Input Tokens',
    color: 'var(--chart-1)',
  },
  outputTokens: {
    label: 'Output Tokens',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig

const modelShareData = [
  { model: 'gemini', requests: 4820, fill: 'var(--color-gemini)' },
  { model: 'gpt4o', requests: 3190, fill: 'var(--color-gpt4o)' },
  { model: 'claude', requests: 2410, fill: 'var(--color-claude)' },
  { model: 'llama', requests: 1180, fill: 'var(--color-llama)' },
]

const modelShareConfig = {
  requests: {
    label: 'Requests',
  },
  gemini: {
    label: 'Gemini 2.5 Pro',
    color: 'var(--chart-1)',
  },
  gpt4o: {
    label: 'GPT-4o',
    color: 'var(--chart-2)',
  },
  claude: {
    label: 'Claude Sonnet',
    color: 'var(--chart-3)',
  },
  llama: {
    label: 'Llama 3.3',
    color: 'var(--chart-4)',
  },
} satisfies ChartConfig

const recentRequests = [
  {
    id: 'REQ-9042',
    task: 'OBD-II Fault Code P0301 Diagnosis',
    model: 'Gemini 2.5 Pro',
    tokens: '2,410',
    latency: '0.82s',
    status: 'Success',
  },
  {
    id: 'REQ-9041',
    task: 'Customer Service Quote Draft (#SO-4821)',
    model: 'GPT-4o',
    tokens: '1,680',
    latency: '1.14s',
    status: 'Success',
  },
  {
    id: 'REQ-9040',
    task: 'Parts Inventory Reorder Forecast',
    model: 'Claude Sonnet',
    tokens: '4,120',
    latency: '1.45s',
    status: 'Success',
  },
  {
    id: 'REQ-9039',
    task: 'Technician Bay Assignment Summary',
    model: 'Gemini 2.5 Pro',
    tokens: '1,190',
    latency: '0.68s',
    status: 'Success',
  },
  {
    id: 'REQ-9038',
    task: 'Warranty Claim Text Extraction',
    model: 'Llama 3.3',
    tokens: '3,050',
    latency: '2.31s',
    status: 'Warning',
  },
]

const presetPrompts = [
  {
    label: 'Diagnose P0301',
    prompt:
      'Analyze OBD-II code P0301 on a 2020 Ford F-150 and list the top 3 inspection steps for the technician.',
  },
  {
    label: 'Draft Quote',
    prompt:
      'Write a clear, friendly customer estimate for front brake pad & rotor replacement plus brake fluid flush.',
  },
  {
    label: 'Bay Summary',
    prompt:
      'Summarize today’s garage bay utilization and highlight any pending parts bottlenecks.',
  },
]

export default function AIDashboard() {
  const [range, setRange] = React.useState<'7d' | '30d' | '90d'>('7d')
  const [selectedModel, setSelectedModel] = React.useState('gemini-2.5-pro')
  const [prompt, setPrompt] = React.useState(presetPrompts[0].prompt)
  const [response, setResponse] = React.useState(
    'Ready to run. Select a preset or enter a custom prompt to test AI assistant responses.'
  )

  const totalRequests = React.useMemo(
    () => modelShareData.reduce((sum, item) => sum + item.requests, 0),
    []
  )

  const handleRunPrompt = () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt first.')
      return
    }
    setResponse(
      `[${selectedModel}] Generated response for: "${prompt.trim()}"\n\n• Inspection Step 1: Check ignition coil and spark plug on Cylinder 1.\n• Inspection Step 2: Verify fuel injector pulse and resistance.\n• Inspection Step 3: Run a cylinder compression test if ignition and fuel check out.`
    )
    toast.success(`Prompt executed with ${selectedModel}`)
  }

  return (
    <>
      <Header>
        <div className='flex items-center gap-2'>
          <Sparkles className='text-primary h-5 w-5' />
          <span className='font-semibold'>AI Workspace</span>
        </div>
        <div className='ml-auto flex items-center space-x-4'>
          <Search />
          <ThemeSwitch />
          <ProfileDropdown />
        </div>
      </Header>

      <Main className='space-y-6'>
        <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <h1 className='text-2xl font-bold tracking-tight'>AI Dashboard</h1>
            <p className='text-muted-foreground text-sm'>
              Monitor AI model usage, token consumption, latency, and run
              interactive prompts.
            </p>
          </div>
          <div className='flex items-center gap-2'>
            <Select
              value={range}
              onValueChange={(v) => setRange(v as '7d' | '30d' | '90d')}
            >
              <SelectTrigger className='w-[140px]'>
                <SelectValue placeholder='Time range' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='7d'>Last 7 days</SelectItem>
                <SelectItem value='30d'>Last 30 days</SelectItem>
                <SelectItem value='90d'>Last 90 days</SelectItem>
              </SelectContent>
            </Select>
            <Button
              onClick={() => toast.success('AI usage report exported as CSV.')}
            >
              Export Usage
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Total AI Requests
              </CardTitle>
              <Zap className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>11,600</div>
              <p className='text-muted-foreground text-xs'>
                +22.4% vs previous period
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Tokens Processed
              </CardTitle>
              <Cpu className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>4.77M</div>
              <p className='text-muted-foreground text-xs'>
                2.86M input · 1.91M output
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Avg. Latency
              </CardTitle>
              <Clock className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>1.08s</div>
              <p className='text-muted-foreground text-xs'>
                -140ms faster than last week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Estimated Spend
              </CardTitle>
              <Coins className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>$148.20</div>
              <p className='text-muted-foreground text-xs'>
                Within $250.00 monthly budget
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Middle Grid: Area Chart + Donut Chart */}
        <div className='grid gap-4 lg:grid-cols-7'>
          <Card className='lg:col-span-4'>
            <CardHeader>
              <CardTitle>Token Usage Over Time</CardTitle>
              <CardDescription>
                Input vs. output token consumption for the selected period
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={tokenChartConfig}
                className='h-[300px] w-full'
              >
                <AreaChart accessibilityLayer data={usageDataByRange[range]}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey='day'
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Area
                    dataKey='inputTokens'
                    type='monotone'
                    fill='var(--color-inputTokens)'
                    fillOpacity={0.25}
                    stroke='var(--color-inputTokens)'
                    strokeWidth={2}
                  />
                  <Area
                    dataKey='outputTokens'
                    type='monotone'
                    fill='var(--color-outputTokens)'
                    fillOpacity={0.25}
                    stroke='var(--color-outputTokens)'
                    strokeWidth={2}
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className='flex flex-col lg:col-span-3'>
            <CardHeader className='items-center pb-0'>
              <CardTitle>Requests by Model</CardTitle>
              <CardDescription>
                Distribution across active LLM providers
              </CardDescription>
            </CardHeader>
            <CardContent className='flex-1 pb-0'>
              <ChartContainer
                config={modelShareConfig}
                className='mx-auto aspect-square max-h-[260px]'
              >
                <PieChart>
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Pie
                    data={modelShareData}
                    dataKey='requests'
                    nameKey='model'
                    innerRadius={58}
                    strokeWidth={5}
                  >
                    <Label
                      content={({ viewBox }) => {
                        if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                          return (
                            <text
                              x={viewBox.cx}
                              y={viewBox.cy}
                              textAnchor='middle'
                              dominantBaseline='middle'
                            >
                              <tspan
                                x={viewBox.cx}
                                y={viewBox.cy}
                                className='fill-foreground text-2xl font-bold'
                              >
                                {totalRequests.toLocaleString()}
                              </tspan>
                              <tspan
                                x={viewBox.cx}
                                y={(viewBox.cy || 0) + 22}
                                className='fill-muted-foreground text-xs'
                              >
                                Requests
                              </tspan>
                            </text>
                          )
                        }
                        return null
                      }}
                    />
                  </Pie>
                  <ChartLegend
                    content={<ChartLegendContent nameKey='model' />}
                    className='-translate-y-2 flex-wrap gap-2'
                  />
                </PieChart>
              </ChartContainer>
            </CardContent>
            <CardFooter className='text-muted-foreground justify-center text-xs'>
              <Activity className='mr-1.5 h-3.5 w-3.5' />
              99.4% overall completion success rate
            </CardFooter>
          </Card>
        </div>

        {/* Bottom Grid: Recent Requests Table + Interactive AI Playground */}
        <div className='grid gap-4 lg:grid-cols-2'>
          <Card>
            <CardHeader>
              <CardTitle>Recent AI Requests</CardTitle>
              <CardDescription>
                Latest prompts processed across garage workflows
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Task</TableHead>
                    <TableHead>Model</TableHead>
                    <TableHead>Tokens</TableHead>
                    <TableHead>Latency</TableHead>
                    <TableHead className='text-right'>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentRequests.map((req) => (
                    <TableRow key={req.id}>
                      <TableCell className='max-w-[200px] truncate font-medium'>
                        {req.task}
                      </TableCell>
                      <TableCell>
                        <Badge variant='secondary'>{req.model}</Badge>
                      </TableCell>
                      <TableCell className='font-mono text-xs'>
                        {req.tokens}
                      </TableCell>
                      <TableCell className='font-mono text-xs'>
                        {req.latency}
                      </TableCell>
                      <TableCell className='text-right'>
                        <Badge
                          variant={
                            req.status === 'Success' ? 'default' : 'outline'
                          }
                        >
                          {req.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className='flex flex-col'>
            <CardHeader className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
              <div>
                <CardTitle className='flex items-center gap-2'>
                  <Bot className='h-4 w-4' />
                  Quick AI Assistant
                </CardTitle>
                <CardDescription>
                  Test prompts for diagnostics, quotes, or summaries
                </CardDescription>
              </div>
              <Select value={selectedModel} onValueChange={setSelectedModel}>
                <SelectTrigger className='w-[170px]'>
                  <SelectValue placeholder='Select model' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='gemini-2.5-pro'>Gemini 2.5 Pro</SelectItem>
                  <SelectItem value='gpt-4o'>GPT-4o</SelectItem>
                  <SelectItem value='claude-sonnet'>Claude Sonnet</SelectItem>
                  <SelectItem value='llama-3.3'>Llama 3.3</SelectItem>
                </SelectContent>
              </Select>
            </CardHeader>
            <CardContent className='flex flex-1 flex-col gap-3'>
              <div className='flex flex-wrap gap-2'>
                {presetPrompts.map((preset) => (
                  <Button
                    key={preset.label}
                    type='button'
                    size='sm'
                    variant='outline'
                    onClick={() => setPrompt(preset.prompt)}
                  >
                    {preset.label}
                  </Button>
                ))}
              </div>
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={3}
                placeholder='Ask the AI assistant...'
              />
              <div className='bg-muted/50 flex-1 rounded-lg border p-3 text-xs whitespace-pre-line'>
                {response}
              </div>
            </CardContent>
            <CardFooter className='justify-end'>
              <Button onClick={handleRunPrompt}>
                <Send className='mr-2 h-4 w-4' />
                Run Prompt
              </Button>
            </CardFooter>
          </Card>
        </div>
      </Main>
    </>
  )
}

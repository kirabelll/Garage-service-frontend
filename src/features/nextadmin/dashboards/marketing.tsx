import * as React from 'react'
import {
  ArrowUpRight,
  DollarSign,
  Eye,
  Megaphone,
  MousePointerClick,
  TrendingUp,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Label,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from 'recharts'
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
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'

const campaignPerformanceData = [
  { month: 'Jul', spend: 12400, revenue: 49600 },
  { month: 'Aug', spend: 13800, revenue: 56580 },
  { month: 'Sep', spend: 15200, revenue: 65360 },
  { month: 'Oct', spend: 16900, revenue: 74360 },
  { month: 'Nov', spend: 19400, revenue: 89240 },
  { month: 'Dec', spend: 21500, revenue: 103200 },
]

const performanceConfig = {
  spend: {
    label: 'Ad Spend ($)',
    color: 'var(--chart-2)',
  },
  revenue: {
    label: 'Attributed Revenue ($)',
    color: 'var(--chart-1)',
  },
} satisfies ChartConfig

const attributionData = [
  { channel: 'google', conversions: 520, fill: 'var(--color-google)' },
  { channel: 'meta', conversions: 340, fill: 'var(--color-meta)' },
  { channel: 'email', conversions: 210, fill: 'var(--color-email)' },
  { channel: 'linkedin', conversions: 130, fill: 'var(--color-linkedin)' },
]

const attributionConfig = {
  conversions: { label: 'Conversions' },
  google: { label: 'Google Ads', color: 'var(--chart-1)' },
  meta: { label: 'Meta Ads', color: 'var(--chart-2)' },
  email: { label: 'Email Campaigns', color: 'var(--chart-3)' },
  linkedin: { label: 'LinkedIn', color: 'var(--chart-4)' },
} satisfies ChartConfig

const activeCampaigns = [
  {
    name: 'Winter Tire & Brake Promo',
    channel: 'Google Ads',
    status: 'Active',
    spend: '$8,400',
    impressions: '420K',
    ctr: '4.12%',
    roas: '5.2x',
  },
  {
    name: 'Fleet Maintenance Retargeting',
    channel: 'LinkedIn',
    status: 'Active',
    spend: '$5,150',
    impressions: '185K',
    ctr: '2.85%',
    roas: '4.6x',
  },
  {
    name: 'First-Time Oil Change Offer',
    channel: 'Meta Ads',
    status: 'Active',
    spend: '$4,920',
    impressions: '510K',
    ctr: '3.64%',
    roas: '4.1x',
  },
  {
    name: 'Annual Inspection Reminder',
    channel: 'Email',
    status: 'Scheduled',
    spend: '$1,200',
    impressions: '92K',
    ctr: '6.40%',
    roas: '7.8x',
  },
  {
    name: 'EV Diagnostics Launch',
    channel: 'Google Ads',
    status: 'Paused',
    spend: '$1,830',
    impressions: '112K',
    ctr: '2.95%',
    roas: '3.4x',
  },
]

export default function MarketingDashboard() {
  const [chartType, setChartType] = React.useState<'area' | 'line'>('area')

  const totalConversions = React.useMemo(
    () => attributionData.reduce((acc, item) => acc + item.conversions, 0),
    []
  )

  return (
    <>
      <Header>
        <div className='ml-auto flex items-center space-x-4'>
          <Search />
          <ThemeSwitch />
          <ProfileDropdown />
        </div>
      </Header>

      <Main>
        <div className='mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <h1 className='text-2xl font-bold tracking-tight'>
              Marketing Dashboard
            </h1>
            <p className='text-muted-foreground text-sm'>
              Evaluate ad spend efficiency, attribution, and active campaign
              ROI.
            </p>
          </div>
          <Button>
            <Megaphone className='mr-2 h-4 w-4' />
            Launch Campaign
          </Button>
        </div>

        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Ad Spend</CardTitle>
              <DollarSign className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>$21,500</div>
              <p className='text-muted-foreground flex items-center gap-1 text-xs'>
                <span className='inline-flex items-center font-medium text-emerald-600 dark:text-emerald-400'>
                  <ArrowUpRight className='h-3 w-3' />
                  +10.8%
                </span>
                vs last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Impressions</CardTitle>
              <Eye className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>1.32M</div>
              <p className='text-muted-foreground flex items-center gap-1 text-xs'>
                <span className='inline-flex items-center font-medium text-emerald-600 dark:text-emerald-400'>
                  <ArrowUpRight className='h-3 w-3' />
                  +22.4%
                </span>
                across all channels
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Click-Through Rate
              </CardTitle>
              <MousePointerClick className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>3.84%</div>
              <p className='text-muted-foreground flex items-center gap-1 text-xs'>
                <span className='inline-flex items-center font-medium text-emerald-600 dark:text-emerald-400'>
                  <ArrowUpRight className='h-3 w-3' />
                  +0.42%
                </span>
                from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>ROAS</CardTitle>
              <TrendingUp className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>4.8x</div>
              <p className='text-muted-foreground flex items-center gap-1 text-xs'>
                <span className='inline-flex items-center font-medium text-emerald-600 dark:text-emerald-400'>
                  <ArrowUpRight className='h-3 w-3' />
                  +0.6x
                </span>
                return on ad spend
              </p>
            </CardContent>
          </Card>
        </div>

        <div className='mt-6 grid gap-4 lg:grid-cols-7'>
          <Card className='lg:col-span-4'>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <div>
                <CardTitle>Campaign Performance</CardTitle>
                <CardDescription>
                  Monthly ad spend compared against attributed revenue
                </CardDescription>
              </div>
              <Tabs
                value={chartType}
                onValueChange={(v) => setChartType(v as 'area' | 'line')}
              >
                <TabsList>
                  <TabsTrigger value='area'>Area</TabsTrigger>
                  <TabsTrigger value='line'>Line</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>
            <CardContent className='pt-4'>
              <ChartContainer
                config={performanceConfig}
                className='h-[300px] w-full'
              >
                {chartType === 'area' ? (
                  <AreaChart
                    data={campaignPerformanceData}
                    margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id='fillRevenue'
                        x1='0'
                        y1='0'
                        x2='0'
                        y2='1'
                      >
                        <stop
                          offset='5%'
                          stopColor='var(--color-revenue)'
                          stopOpacity={0.35}
                        />
                        <stop
                          offset='95%'
                          stopColor='var(--color-revenue)'
                          stopOpacity={0.05}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} strokeDasharray='3 3' />
                    <XAxis
                      dataKey='month'
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(v: number) => `$${Math.round(v / 1000)}k`}
                    />
                    <ChartTooltip
                      content={<ChartTooltipContent indicator='dot' />}
                    />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Area
                      type='monotone'
                      dataKey='revenue'
                      stroke='var(--color-revenue)'
                      fill='url(#fillRevenue)'
                      strokeWidth={2}
                    />
                    <Area
                      type='monotone'
                      dataKey='spend'
                      stroke='var(--color-spend)'
                      fill='var(--color-spend)'
                      fillOpacity={0.12}
                      strokeWidth={2}
                    />
                  </AreaChart>
                ) : (
                  <LineChart
                    data={campaignPerformanceData}
                    margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid vertical={false} strokeDasharray='3 3' />
                    <XAxis
                      dataKey='month'
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(v: number) => `$${Math.round(v / 1000)}k`}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Line
                      type='monotone'
                      dataKey='revenue'
                      stroke='var(--color-revenue)'
                      strokeWidth={2}
                      dot={{ r: 4 }}
                    />
                    <Line
                      type='monotone'
                      dataKey='spend'
                      stroke='var(--color-spend)'
                      strokeWidth={2}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                )}
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className='lg:col-span-3'>
            <CardHeader>
              <CardTitle>Channel Attribution</CardTitle>
              <CardDescription>
                Conversions credited by marketing channel
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={attributionConfig}
                className='mx-auto h-[300px] w-full'
              >
                <PieChart>
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Pie
                    data={attributionData}
                    dataKey='conversions'
                    nameKey='channel'
                    innerRadius={64}
                    outerRadius={95}
                    strokeWidth={4}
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
                                {totalConversions.toLocaleString()}
                              </tspan>
                              <tspan
                                x={viewBox.cx}
                                y={(viewBox.cy || 0) + 22}
                                className='fill-muted-foreground text-xs'
                              >
                                Conversions
                              </tspan>
                            </text>
                          )
                        }
                        return null
                      }}
                    />
                  </Pie>
                  <ChartLegend
                    content={<ChartLegendContent nameKey='channel' />}
                  />
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        <Card className='mt-6'>
          <CardHeader>
            <CardTitle>Active Campaigns</CardTitle>
            <CardDescription>
              Live and scheduled campaigns with spend and ROAS metrics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Campaign</TableHead>
                  <TableHead>Channel</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className='text-right'>Spend</TableHead>
                  <TableHead className='text-right'>Impressions</TableHead>
                  <TableHead className='text-right'>CTR</TableHead>
                  <TableHead className='text-right'>ROAS</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activeCampaigns.map((campaign) => (
                  <TableRow key={campaign.name}>
                    <TableCell className='font-medium'>
                      {campaign.name}
                    </TableCell>
                    <TableCell>{campaign.channel}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          campaign.status === 'Active'
                            ? 'default'
                            : campaign.status === 'Scheduled'
                              ? 'secondary'
                              : 'outline'
                        }
                      >
                        {campaign.status}
                      </Badge>
                    </TableCell>
                    <TableCell className='text-right'>
                      {campaign.spend}
                    </TableCell>
                    <TableCell className='text-right'>
                      {campaign.impressions}
                    </TableCell>
                    <TableCell className='text-right'>{campaign.ctr}</TableCell>
                    <TableCell className='text-right font-semibold'>
                      {campaign.roas}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </Main>
    </>
  )
}

import * as React from 'react'
import { ArrowDownRight, ArrowUpRight, Briefcase } from 'lucide-react'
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

const watchlistTickers = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: '$234.80',
    change: '+1.84%',
    delta: '+$4.24',
    positive: true,
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    price: '$142.65',
    change: '+3.42%',
    delta: '+$4.72',
    positive: true,
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    price: '$428.15',
    change: '+0.95%',
    delta: '+$4.03',
    positive: true,
  },
  {
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    price: '$312.40',
    change: '-1.26%',
    delta: '-$3.98',
    positive: false,
  },
]

const portfolioHistory = [
  { date: 'Jun', value: 142000 },
  { date: 'Jul', value: 148500 },
  { date: 'Aug', value: 145200 },
  { date: 'Sep', value: 156800 },
  { date: 'Oct', value: 164300 },
  { date: 'Nov', value: 173900 },
  { date: 'Dec', value: 184620 },
]

const portfolioConfig = {
  value: {
    label: 'Portfolio Value ($)',
    color: 'var(--chart-1)',
  },
} satisfies ChartConfig

const allocationData = [
  { asset: 'equities', share: 118400, fill: 'var(--color-equities)' },
  { asset: 'etfs', share: 38220, fill: 'var(--color-etfs)' },
  { asset: 'bonds', share: 18500, fill: 'var(--color-bonds)' },
  { asset: 'cash', share: 9500, fill: 'var(--color-cash)' },
]

const allocationConfig = {
  share: { label: 'Value ($)' },
  equities: { label: 'US Equities', color: 'var(--chart-1)' },
  etfs: { label: 'Index ETFs', color: 'var(--chart-2)' },
  bonds: { label: 'Treasury Bonds', color: 'var(--chart-3)' },
  cash: { label: 'Cash Reserve', color: 'var(--chart-4)' },
} satisfies ChartConfig

const holdingsAndTransactions = [
  {
    symbol: 'NVDA',
    company: 'NVIDIA Corp.',
    action: 'Buy',
    shares: 120,
    avgPrice: '$118.40',
    marketValue: '$17,118.00',
    pnl: '+20.5%',
    positive: true,
  },
  {
    symbol: 'AAPL',
    company: 'Apple Inc.',
    action: 'Hold',
    shares: 180,
    avgPrice: '$198.20',
    marketValue: '$42,264.00',
    pnl: '+18.5%',
    positive: true,
  },
  {
    symbol: 'MSFT',
    company: 'Microsoft Corp.',
    action: 'Buy',
    shares: 95,
    avgPrice: '$385.00',
    marketValue: '$40,674.25',
    pnl: '+11.2%',
    positive: true,
  },
  {
    symbol: 'TSLA',
    company: 'Tesla Inc.',
    action: 'Sell',
    shares: 60,
    avgPrice: '$325.10',
    marketValue: '$18,744.00',
    pnl: '-3.9%',
    positive: false,
  },
]

export default function StocksDashboard() {
  const [timeframe, setTimeframe] = React.useState<'3m' | '6m'>('6m')

  const visibleHistory = React.useMemo(
    () =>
      timeframe === '3m' ? portfolioHistory.slice(-4) : portfolioHistory,
    [timeframe]
  )

  const totalPortfolio = React.useMemo(
    () => allocationData.reduce((acc, item) => acc + item.share, 0),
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
              Stocks Dashboard
            </h1>
            <p className='text-muted-foreground text-sm'>
              Live watchlist tickers, portfolio performance, and asset
              allocation.
            </p>
          </div>
          <Button>
            <Briefcase className='mr-2 h-4 w-4' />
            Place Order
          </Button>
        </div>

        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {watchlistTickers.map((ticker) => (
            <Card key={ticker.symbol}>
              <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                <div>
                  <CardTitle className='text-base font-bold'>
                    {ticker.symbol}
                  </CardTitle>
                  <CardDescription className='text-xs'>
                    {ticker.name}
                  </CardDescription>
                </div>
                <Badge
                  variant={ticker.positive ? 'secondary' : 'destructive'}
                  className='gap-1'
                >
                  {ticker.positive ? (
                    <ArrowUpRight className='h-3 w-3' />
                  ) : (
                    <ArrowDownRight className='h-3 w-3' />
                  )}
                  {ticker.change}
                </Badge>
              </CardHeader>
              <CardContent>
                <div className='text-2xl font-bold'>{ticker.price}</div>
                <p
                  className={
                    ticker.positive
                      ? 'text-xs font-medium text-emerald-600 dark:text-emerald-400'
                      : 'text-xs font-medium text-red-600 dark:text-red-400'
                  }
                >
                  {ticker.delta} today
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className='mt-6 grid gap-4 lg:grid-cols-7'>
          <Card className='lg:col-span-4'>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <div>
                <CardTitle>Portfolio Value</CardTitle>
                <CardDescription>
                  Total equity curve across all brokerage holdings
                </CardDescription>
              </div>
              <Tabs
                value={timeframe}
                onValueChange={(v) => setTimeframe(v as '3m' | '6m')}
              >
                <TabsList>
                  <TabsTrigger value='3m'>3M</TabsTrigger>
                  <TabsTrigger value='6m'>6M</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>
            <CardContent className='pt-4'>
              <ChartContainer
                config={portfolioConfig}
                className='h-[300px] w-full'
              >
                <AreaChart
                  data={visibleHistory}
                  margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id='fillPortfolio'
                      x1='0'
                      y1='0'
                      x2='0'
                      y2='1'
                    >
                      <stop
                        offset='5%'
                        stopColor='var(--color-value)'
                        stopOpacity={0.35}
                      />
                      <stop
                        offset='95%'
                        stopColor='var(--color-value)'
                        stopOpacity={0.05}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} strokeDasharray='3 3' />
                  <XAxis
                    dataKey='date'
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
                  <Area
                    type='monotone'
                    dataKey='value'
                    stroke='var(--color-value)'
                    fill='url(#fillPortfolio)'
                    strokeWidth={2}
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className='lg:col-span-3'>
            <CardHeader>
              <CardTitle>Asset Allocation</CardTitle>
              <CardDescription>
                Portfolio diversification by asset class
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={allocationConfig}
                className='mx-auto h-[300px] w-full'
              >
                <PieChart>
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Pie
                    data={allocationData}
                    dataKey='share'
                    nameKey='asset'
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
                                className='fill-foreground text-xl font-bold'
                              >
                                ${Math.round(totalPortfolio / 1000)}k
                              </tspan>
                              <tspan
                                x={viewBox.cx}
                                y={(viewBox.cy || 0) + 22}
                                className='fill-muted-foreground text-xs'
                              >
                                Net Worth
                              </tspan>
                            </text>
                          )
                        }
                        return null
                      }}
                    />
                  </Pie>
                  <ChartLegend
                    content={<ChartLegendContent nameKey='asset' />}
                  />
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        <Card className='mt-6'>
          <CardHeader>
            <CardTitle>Holdings &amp; Transactions</CardTitle>
            <CardDescription>
              Current equity positions and recent order activity
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ticker</TableHead>
                  <TableHead>Last Action</TableHead>
                  <TableHead className='text-right'>Shares</TableHead>
                  <TableHead className='text-right'>Avg. Cost</TableHead>
                  <TableHead className='text-right'>Market Value</TableHead>
                  <TableHead className='text-right'>Total Return</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {holdingsAndTransactions.map((item) => (
                  <TableRow key={item.symbol}>
                    <TableCell>
                      <div className='font-semibold'>{item.symbol}</div>
                      <div className='text-muted-foreground text-xs'>
                        {item.company}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          item.action === 'Buy'
                            ? 'default'
                            : item.action === 'Hold'
                              ? 'secondary'
                              : 'outline'
                        }
                      >
                        {item.action}
                      </Badge>
                    </TableCell>
                    <TableCell className='text-right'>{item.shares}</TableCell>
                    <TableCell className='text-right'>
                      {item.avgPrice}
                    </TableCell>
                    <TableCell className='text-right font-medium'>
                      {item.marketValue}
                    </TableCell>
                    <TableCell className='text-right'>
                      <Badge
                        variant={item.positive ? 'secondary' : 'destructive'}
                      >
                        {item.pnl}
                      </Badge>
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

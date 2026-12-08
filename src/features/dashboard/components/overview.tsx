import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'

const data = [
  { month: 'Jan', revenue: 4250 },
  { month: 'Feb', revenue: 3890 },
  { month: 'Mar', revenue: 5120 },
  { month: 'Apr', revenue: 4780 },
  { month: 'May', revenue: 5640 },
  { month: 'Jun', revenue: 6190 },
  { month: 'Jul', revenue: 5820 },
  { month: 'Aug', revenue: 6450 },
  { month: 'Sep', revenue: 5930 },
  { month: 'Oct', revenue: 6720 },
  { month: 'Nov', revenue: 7150 },
  { month: 'Dec', revenue: 7680 },
]

const chartConfig = {
  revenue: {
    label: 'Revenue ($)',
    color: 'var(--chart-1)',
  },
} satisfies ChartConfig

export function Overview() {
  return (
    <ChartContainer config={chartConfig} className='h-[350px] w-full'>
      <BarChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey='month'
          stroke='#888888'
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke='#888888'
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `$${value}`}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Bar
          dataKey='revenue'
          fill='var(--color-revenue)'
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ChartContainer>
  )
}

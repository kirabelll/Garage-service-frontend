import { Avatar, AvatarFallback } from '@/components/ui/avatar'

const recentOrders = [
  {
    initials: 'OM',
    name: 'Olivia Martin',
    detail: '2022 Toyota Camry · Brake Service',
    amount: '+$485.00',
  },
  {
    initials: 'JL',
    name: 'Jackson Lee',
    detail: '2020 Ford F-150 · Engine Diagnostics',
    amount: '+$320.00',
  },
  {
    initials: 'IN',
    name: 'Isabella Nguyen',
    detail: '2023 Honda CR-V · Oil & Filter',
    amount: '+$115.00',
  },
  {
    initials: 'WK',
    name: 'William Kim',
    detail: '2021 BMW X3 · Tires & Alignment',
    amount: '+$640.00',
  },
  {
    initials: 'SD',
    name: 'Sofia Davis',
    detail: '2019 Tesla Model 3 · Battery Check',
    amount: '+$210.00',
  },
]

export function RecentSales() {
  return (
    <div className='space-y-6'>
      {recentOrders.map((order) => (
        <div key={order.name} className='flex items-center gap-4'>
          <Avatar className='h-9 w-9'>
            <AvatarFallback>{order.initials}</AvatarFallback>
          </Avatar>
          <div className='flex flex-1 flex-wrap items-center justify-between gap-2'>
            <div className='space-y-1'>
              <p className='text-sm leading-none font-medium'>{order.name}</p>
              <p className='text-muted-foreground text-xs'>{order.detail}</p>
            </div>
            <div className='font-mono text-sm font-medium'>{order.amount}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

import * as React from 'react'
import { ChevronRight } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'

interface NextAdminPageShellProps {
  title: string
  description?: string
  breadcrumb?: string[]
  actions?: React.ReactNode
  children: React.ReactNode
}

export function NextAdminPageShell({
  title,
  description,
  breadcrumb,
  actions,
  children,
}: NextAdminPageShellProps) {
  return (
    <>
      <Header fixed>
        <Search />
        <div className='ml-auto flex items-center space-x-4'>
          <ThemeSwitch />
          <ProfileDropdown />
        </div>
      </Header>

      <Main>
        <div className='mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
          <div className='space-y-1'>
            {breadcrumb && breadcrumb.length > 0 && (
              <nav
                aria-label='Breadcrumb'
                className='text-muted-foreground flex items-center gap-1.5 text-xs'
              >
                <span>NextAdmin</span>
                {breadcrumb.map((item) => (
                  <React.Fragment key={item}>
                    <ChevronRight className='h-3.5 w-3.5' />
                    <span className='last:text-foreground last:font-medium'>
                      {item}
                    </span>
                  </React.Fragment>
                ))}
              </nav>
            )}
            <h1 className='text-2xl font-bold tracking-tight'>{title}</h1>
            {description && (
              <p className='text-muted-foreground text-sm'>{description}</p>
            )}
          </div>
          {actions && <div className='flex items-center gap-2'>{actions}</div>}
        </div>
        <div className='space-y-6'>{children}</div>
      </Main>
    </>
  )
}

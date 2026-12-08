import {
  IconBarrierBlock,
  IconBrowserCheck,
  IconBug,
  IconCalendar,
  IconChartBar,
  IconChecklist,
  IconComponents,
  IconCreditCard,
  IconError404,
  IconFolder,
  IconForms,
  IconHelp,
  IconLayoutDashboard,
  IconLock,
  IconLockAccess,
  IconMail,
  IconMessages,
  IconNotification,
  IconPackages,
  IconPalette,
  IconServerOff,
  IconSettings,
  IconSparkles,
  IconTable,
  IconTool,
  IconUser,
  IconUserCog,
  IconUserOff,
  IconUsers,
} from '@tabler/icons-react'
import { AudioWaveform, Command, GalleryVerticalEnd } from 'lucide-react'
import { ClerkLogo } from '@/assets/clerk-logo'
import { type SidebarData } from '../types'

export const sidebarData: SidebarData = {
  user: {
    name: 'satnaing',
    email: 'satnaingdev@gmail.com',
    avatar: '/avatars/shadcn.jpg',
  },
  teams: [
    {
      name: 'Shadcn Admin',
      logo: Command,
      plan: 'Vite + ShadcnUI',
    },
    {
      name: 'Acme Inc',
      logo: GalleryVerticalEnd,
      plan: 'Enterprise',
    },
    {
      name: 'Acme Corp.',
      logo: AudioWaveform,
      plan: 'Startup',
    },
  ],
  navGroups: [
    {
      title: 'General',
      items: [
        {
          title: 'Dashboard',
          icon: IconLayoutDashboard,
          items: [
            {
              title: 'Overview',
              url: '/',
            },
            {
              title: 'AI Dashboard',
              url: '/ai',
              badge: 'New',
            },
            {
              title: 'Analytics',
              url: '/analytics',
            },
            {
              title: 'CRM',
              url: '/crm',
            },
            {
              title: 'Marketing',
              url: '/marketing',
            },
            {
              title: 'SaaS',
              url: '/saas',
            },
            {
              title: 'Stocks',
              url: '/stocks',
            },
          ],
        },
        {
          title: 'Calendar',
          url: '/calendar',
          icon: IconCalendar,
        },
        {
          title: 'Email',
          url: '/email',
          icon: IconMail,
        },
        {
          title: 'File Manager',
          url: '/file-manager',
          icon: IconFolder,
        },
        {
          title: 'Profile',
          url: '/profile',
          icon: IconUser,
        },
        {
          title: 'Tasks',
          icon: IconChecklist,
          items: [
            {
              title: 'Task List',
              url: '/task/list',
            },
            {
              title: 'Kanban Board',
              url: '/task/kanban',
            },
            {
              title: 'Tasks Table',
              url: '/tasks',
            },
          ],
        },
        {
          title: 'Billing & Teams',
          icon: IconCreditCard,
          items: [
            {
              title: 'Billing & Plan',
              url: '/billing-and-plan',
            },
            {
              title: 'Pricing Tables',
              url: '/pricing-tables',
            },
            {
              title: 'Business Invoice',
              url: '/invoice/business',
            },
            {
              title: 'Payment Receipt',
              url: '/invoice/payment',
            },
            {
              title: 'Manage Team',
              url: '/manage-team',
            },
            {
              title: 'Teams',
              url: '/teams',
            },
            {
              title: 'Connected Apps',
              url: '/connected-apps',
            },
          ],
        },
        {
          title: 'Apps',
          url: '/apps',
          icon: IconPackages,
        },
        {
          title: 'Chats',
          url: '/chats',
          badge: '3',
          icon: IconMessages,
        },
        {
          title: 'Users',
          url: '/users',
          icon: IconUsers,
        },
        {
          title: 'Secured by Clerk',
          icon: ClerkLogo,
          items: [
            {
              title: 'Sign In',
              url: '/clerk/sign-in',
            },
            {
              title: 'Sign Up',
              url: '/clerk/sign-up',
            },
            {
              title: 'User Management',
              url: '/clerk/user-management',
            },
          ],
        },
      ],
    },
    {
      title: 'Components & Data',
      items: [
        {
          title: 'Forms',
          icon: IconForms,
          items: [
            {
              title: 'Form Elements',
              url: '/form-elements',
            },
            {
              title: 'Form Layouts',
              url: '/form-layouts',
            },
          ],
        },
        {
          title: 'Tables',
          icon: IconTable,
          items: [
            {
              title: 'Basic Tables',
              url: '/tables/basic-tables',
            },
            {
              title: 'Data Tables',
              url: '/tables/data-tables',
            },
          ],
        },
        {
          title: 'Charts',
          icon: IconChartBar,
          items: [
            {
              title: 'Bar Charts',
              url: '/charts/bar-charts',
            },
            {
              title: 'Line Charts',
              url: '/charts/line-charts',
            },
            {
              title: 'Pie Charts',
              url: '/charts/pie-charts',
            },
          ],
        },
        {
          title: 'UI Elements',
          icon: IconComponents,
          items: [
            { title: 'Accordion', url: '/ui-elements/accordion' },
            { title: 'Alerts', url: '/ui-elements/alerts' },
            { title: 'Avatars', url: '/ui-elements/avatars' },
            { title: 'Badges', url: '/ui-elements/badges' },
            { title: 'Breadcrumbs', url: '/ui-elements/breadcrumbs' },
            { title: 'Buttons', url: '/ui-elements/buttons' },
            { title: 'Cards', url: '/ui-elements/cards' },
            { title: 'Carousel', url: '/ui-elements/carousel' },
            { title: 'Dialogs', url: '/ui-elements/dialogs' },
            { title: 'Dropdowns', url: '/ui-elements/dropdowns' },
            { title: 'Pagination', url: '/ui-elements/pagination' },
            { title: 'Popovers', url: '/ui-elements/popovers' },
            { title: 'Progress', url: '/ui-elements/progress' },
            { title: 'Tabs', url: '/ui-elements/tabs' },
            { title: 'Tooltips', url: '/ui-elements/tooltips' },
          ],
        },
        {
          title: 'Status Pages',
          icon: IconSparkles,
          items: [
            { title: 'Coming Soon', url: '/coming-soon' },
            { title: 'Maintenance', url: '/maintenance' },
            { title: 'Mail Success', url: '/mail-success' },
            { title: 'Terms & Conditions', url: '/terms-and-conditions' },
          ],
        },
      ],
    },
    {
      title: 'Pages',
      items: [
        {
          title: 'Auth',
          icon: IconLockAccess,
          items: [
            {
              title: 'Sign In',
              url: '/sign-in',
            },
            {
              title: 'Sign In (2 Col)',
              url: '/sign-in-2',
            },
            {
              title: 'Sign Up',
              url: '/sign-up',
            },
            {
              title: 'Forgot Password',
              url: '/forgot-password',
            },
            {
              title: 'OTP',
              url: '/otp',
            },
          ],
        },
        {
          title: 'Errors',
          icon: IconBug,
          items: [
            {
              title: 'Unauthorized',
              url: '/401',
              icon: IconLock,
            },
            {
              title: 'Forbidden',
              url: '/403',
              icon: IconUserOff,
            },
            {
              title: 'Not Found',
              url: '/404',
              icon: IconError404,
            },
            {
              title: 'Internal Server Error',
              url: '/500',
              icon: IconServerOff,
            },
            {
              title: 'Maintenance Error',
              url: '/503',
              icon: IconBarrierBlock,
            },
          ],
        },
      ],
    },
    {
      title: 'Other',
      items: [
        {
          title: 'Settings',
          icon: IconSettings,
          items: [
            {
              title: 'Profile',
              url: '/settings',
              icon: IconUserCog,
            },
            {
              title: 'Account',
              url: '/settings/account',
              icon: IconTool,
            },
            {
              title: 'Appearance',
              url: '/settings/appearance',
              icon: IconPalette,
            },
            {
              title: 'Notifications',
              url: '/settings/notifications',
              icon: IconNotification,
            },
            {
              title: 'Display',
              url: '/settings/display',
              icon: IconBrowserCheck,
            },
          ],
        },
        {
          title: 'Help Center',
          url: '/help-center',
          icon: IconHelp,
        },
      ],
    },
  ],
}

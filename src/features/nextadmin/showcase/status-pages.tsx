import * as React from 'react'
import { Link } from '@tanstack/react-router'
import {
  ArrowLeft,
  Bell,
  CheckCircle2,
  Clock,
  FileText,
  MailCheck,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import { toast } from 'sonner'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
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
import { Input } from '@/components/ui/input'
import { NextAdminPageShell } from './page-shell'

export function ComingSoonPage() {
  const [email, setEmail] = React.useState('')

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) {
      toast.error('Please enter an email address first.')
      return
    }
    toast.success(`You will be notified at ${email} when we launch!`)
    setEmail('')
  }

  return (
    <NextAdminPageShell
      title='Coming Soon'
      description='Upcoming module launch preview and early-access notification.'
      breadcrumb={['Pages', 'Coming Soon']}
    >
      <Card className='mx-auto max-w-3xl overflow-hidden'>
        <CardHeader className='space-y-3 text-center'>
          <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary'>
            <Rocket className='h-7 w-7' />
          </div>
          <div className='flex justify-center'>
            <Badge variant='secondary'>Launching Q1 2027</Badge>
          </div>
          <CardTitle className='text-3xl font-bold'>
            Something New Is Under Construction
          </CardTitle>
          <CardDescription className='mx-auto max-w-xl text-base'>
            We are crafting an automated diagnostics & fleet telemetry hub.
            Leave your email below to get early access as soon as it goes live.
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-6'>
          <div className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
            {[
              { label: 'Days', value: '18' },
              { label: 'Hours', value: '14' },
              { label: 'Minutes', value: '36' },
              { label: 'Seconds', value: '42' },
            ].map((item) => (
              <div
                key={item.label}
                className='bg-muted/50 rounded-lg border p-4 text-center'
              >
                <div className='text-2xl font-bold'>{item.value}</div>
                <div className='text-muted-foreground text-xs'>
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleNotify}
            className='mx-auto flex max-w-md flex-col gap-2 sm:flex-row'
          >
            <Input
              type='email'
              placeholder='Enter your work email...'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button type='submit' className='shrink-0'>
              <Bell className='mr-2 h-4 w-4' />
              Notify Me
            </Button>
          </form>
        </CardContent>
        <CardFooter className='justify-center'>
          <Button variant='ghost' asChild>
            <Link to='/'>
              <ArrowLeft className='mr-2 h-4 w-4' />
              Back to Dashboard
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </NextAdminPageShell>
  )
}

export function MaintenancePage() {
  return (
    <NextAdminPageShell
      title='Maintenance'
      description='Scheduled system maintenance status and service health overview.'
      breadcrumb={['Pages', 'Maintenance']}
    >
      <Card className='mx-auto max-w-2xl'>
        <CardHeader className='space-y-3 text-center'>
          <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400'>
            <Wrench className='h-7 w-7' />
          </div>
          <div className='flex justify-center'>
            <Badge variant='secondary'>Scheduled Maintenance Window</Badge>
          </div>
          <CardTitle className='text-2xl font-bold'>
            System Upgrade in Progress
          </CardTitle>
          <CardDescription>
            We are applying database performance optimizations and security
            patches. Core services will resume shortly.
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-4'>
          <Alert>
            <Clock className='h-4 w-4' />
            <AlertTitle>Estimated Completion</AlertTitle>
            <AlertDescription>
              Expected downtime is approximately 30 minutes (14:00 – 14:30 UTC).
            </AlertDescription>
          </Alert>

          <div className='space-y-2 rounded-lg border p-4 text-sm'>
            <div className='flex items-center justify-between'>
              <span>API Gateway</span>
              <Badge>Operational</Badge>
            </div>
            <div className='flex items-center justify-between'>
              <span>Telemetry Ingestion</span>
              <Badge variant='secondary'>Upgrading</Badge>
            </div>
            <div className='flex items-center justify-between'>
              <span>Billing & Invoices</span>
              <Badge>Operational</Badge>
            </div>
          </div>
        </CardContent>
        <CardFooter className='justify-center gap-2'>
          <Button
            variant='outline'
            onClick={() => toast.info('All systems checked — upgrade 85% complete.')}
          >
            <RefreshCw className='mr-2 h-4 w-4' />
            Refresh Status
          </Button>
          <Button asChild>
            <Link to='/'>Return Home</Link>
          </Button>
        </CardFooter>
      </Card>
    </NextAdminPageShell>
  )
}

export function MailSuccessPage() {
  return (
    <NextAdminPageShell
      title='Mail Success'
      description='Confirmation state for transactional email delivery.'
      breadcrumb={['Pages', 'Mail Success']}
    >
      <Card className='mx-auto max-w-xl text-center'>
        <CardHeader className='space-y-3'>
          <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'>
            <MailCheck className='h-7 w-7' />
          </div>
          <div className='flex justify-center'>
            <Badge>Delivered</Badge>
          </div>
          <CardTitle className='text-2xl font-bold'>
            Your Email Has Been Sent!
          </CardTitle>
          <CardDescription>
            We have dispatched the verification and onboarding instructions to{' '}
            <span className='text-foreground font-medium'>
              alex.morgan@nextadmin.dev
            </span>
            .
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className='bg-muted/40 space-y-2 rounded-lg border p-4 text-left text-sm'>
            <div className='flex items-center gap-2 font-medium'>
              <CheckCircle2 className='h-4 w-4 text-emerald-500' />
              Message ID: MSG-2026-88412
            </div>
            <p className='text-muted-foreground text-xs'>
              If you do not see the email within a few minutes, please check your
              spam or promotions folder.
            </p>
          </div>
        </CardContent>
        <CardFooter className='justify-center gap-2'>
          <Button
            variant='outline'
            onClick={() => toast.success('Verification email resent.')}
          >
            Resend Email
          </Button>
          <Button asChild>
            <Link to='/'>Back to Dashboard</Link>
          </Button>
        </CardFooter>
      </Card>
    </NextAdminPageShell>
  )
}

const termsSections = [
  {
    id: 'acceptance',
    title: '1. Acceptance of Terms',
    body: 'By accessing or using the NextAdmin Garage & Fleet Operations platform, you agree to be bound by these Terms and Conditions and all applicable laws and regulations.',
  },
  {
    id: 'license',
    title: '2. Workspace License & Permitted Use',
    body: 'We grant your organization a non-exclusive, non-transferable license to use the dashboard, analytics modules, and API integrations strictly for internal business operations.',
  },
  {
    id: 'security',
    title: '3. Account Responsibilities & Security',
    body: 'Administrators are responsible for maintaining the confidentiality of workspace credentials, enforcing multi-factor authentication, and promptly revoking access for departed team members.',
  },
  {
    id: 'privacy',
    title: '4. Data Protection & Privacy',
    body: 'Customer, vehicle, and billing records remain the sole property of your organization. We process telemetry and diagnostic logs solely to deliver and improve service reliability.',
  },
  {
    id: 'liability',
    title: '5. Limitation of Liability',
    body: 'To the maximum extent permitted by law, NextAdmin shall not be liable for any indirect, incidental, or consequential damages arising from service interruptions or third-party integrations.',
  },
]

export function TermsAndConditionsPage() {
  return (
    <NextAdminPageShell
      title='Terms & Conditions'
      description='Platform usage agreement, data governance, and legal terms.'
      breadcrumb={['Pages', 'Terms & Conditions']}
      actions={
        <Badge variant='outline' className='gap-1.5'>
          <ShieldCheck className='h-3.5 w-3.5' />
          Effective Dec 1, 2026
        </Badge>
      }
    >
      <div className='grid gap-6 lg:grid-cols-4'>
        <Card className='h-fit lg:col-span-1'>
          <CardHeader>
            <CardTitle className='text-base'>Table of Contents</CardTitle>
          </CardHeader>
          <CardContent className='space-y-1.5 text-sm'>
            {termsSections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className='text-muted-foreground hover:text-foreground block rounded-md px-2 py-1.5 transition-colors'
              >
                {sec.title}
              </a>
            ))}
          </CardContent>
        </Card>

        <Card className='lg:col-span-3'>
          <CardHeader>
            <div className='flex items-center gap-2'>
              <FileText className='text-primary h-5 w-5' />
              <CardTitle>Service Agreement</CardTitle>
            </div>
            <CardDescription>
              Please review the sections below carefully before continuing.
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-6'>
            {termsSections.map((sec) => (
              <section key={sec.id} id={sec.id} className='space-y-1.5'>
                <h2 className='text-base font-semibold'>{sec.title}</h2>
                <p className='text-muted-foreground text-sm leading-relaxed'>
                  {sec.body}
                </p>
              </section>
            ))}
          </CardContent>
          <CardFooter className='justify-end gap-2'>
            <Button
              variant='outline'
              onClick={() => toast.info('Terms PDF downloaded.')}
            >
              Download PDF
            </Button>
            <Button
              onClick={() =>
                toast.success('Terms & Conditions acknowledged.')
              }
            >
              Accept Terms
            </Button>
          </CardFooter>
        </Card>
      </div>
    </NextAdminPageShell>
  )
}

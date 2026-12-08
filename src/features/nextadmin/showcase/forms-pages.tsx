import * as React from 'react'
import { Eye, EyeOff, Lock, Mail, Search, Upload, User } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { NextAdminPageShell } from './page-shell'

export function FormElementsPage() {
  const [showPassword, setShowPassword] = React.useState(false)
  const [bio, setBio] = React.useState('')
  const [notifications, setNotifications] = React.useState({
    email: true,
    sms: false,
    marketing: true,
  })
  const [plan, setPlan] = React.useState('pro')
  const [country, setCountry] = React.useState('us')
  const [checkedItems, setCheckedItems] = React.useState({
    terms: true,
    updates: false,
    beta: true,
  })

  return (
    <NextAdminPageShell
      title='Form Elements'
      description='Inputs, textareas, checkboxes, radio groups, switches, and select controls.'
      breadcrumb={['Forms', 'Form Elements']}
    >
      <div className='grid gap-6 lg:grid-cols-2'>
        <Card>
          <CardHeader>
            <CardTitle>Input Fields</CardTitle>
            <CardDescription>
              Standard, icon-prefixed, password, and disabled input variants.
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='space-y-2'>
              <Label htmlFor='default-input'>Default Input</Label>
              <Input id='default-input' placeholder='Enter your full name' />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='icon-input'>Search with Icon</Label>
              <div className='relative'>
                <Search className='text-muted-foreground absolute top-2.5 left-3 h-4 w-4' />
                <Input
                  id='icon-input'
                  className='pl-9'
                  placeholder='Search customers, orders...'
                />
              </div>
            </div>
            <div className='space-y-2'>
              <Label htmlFor='password-input'>Password Toggle</Label>
              <div className='relative'>
                <Lock className='text-muted-foreground absolute top-2.5 left-3 h-4 w-4' />
                <Input
                  id='password-input'
                  type={showPassword ? 'text' : 'password'}
                  defaultValue='NextAdmin2026!'
                  className='pr-10 pl-9'
                />
                <Button
                  type='button'
                  variant='ghost'
                  size='icon'
                  className='absolute top-0 right-0 h-9 w-9'
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? (
                    <EyeOff className='h-4 w-4' />
                  ) : (
                    <Eye className='h-4 w-4' />
                  )}
                </Button>
              </div>
            </div>
            <div className='grid gap-4 sm:grid-cols-2'>
              <div className='space-y-2'>
                <Label htmlFor='disabled-input'>Disabled Input</Label>
                <Input
                  id='disabled-input'
                  disabled
                  defaultValue='Read-only system ID'
                />
              </div>
              <div className='space-y-2'>
                <Label htmlFor='file-input'>File Upload</Label>
                <div className='relative'>
                  <Input id='file-input' type='file' className='cursor-pointer' />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Select & Textarea</CardTitle>
            <CardDescription>
              Dropdown selection menus and multi-line textareas with live count.
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='space-y-2'>
              <Label>Country / Region</Label>
              <Select value={country} onValueChange={setCountry}>
                <SelectTrigger className='w-full'>
                  <SelectValue placeholder='Select a country' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='us'>United States</SelectItem>
                  <SelectItem value='uk'>United Kingdom</SelectItem>
                  <SelectItem value='de'>Germany</SelectItem>
                  <SelectItem value='jp'>Japan</SelectItem>
                  <SelectItem value='et'>Ethiopia</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='space-y-2'>
              <Label>Timezone</Label>
              <Select defaultValue='utc'>
                <SelectTrigger className='w-full'>
                  <SelectValue placeholder='Select timezone' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='utc'>UTC (Coordinated Universal Time)</SelectItem>
                  <SelectItem value='est'>EST (Eastern Standard Time)</SelectItem>
                  <SelectItem value='eat'>EAT (East Africa Time)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='space-y-2'>
              <div className='flex items-center justify-between'>
                <Label htmlFor='bio-textarea'>Project Notes</Label>
                <span className='text-muted-foreground text-xs'>
                  {bio.length}/240
                </span>
              </div>
              <Textarea
                id='bio-textarea'
                maxLength={240}
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder='Write a concise summary or service note...'
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Checkboxes & Radio Groups</CardTitle>
            <CardDescription>
              Multi-select checkboxes and single-choice radio options.
            </CardDescription>
          </CardHeader>
          <CardContent className='grid gap-6 sm:grid-cols-2'>
            <div className='space-y-3'>
              <Label className='text-sm font-semibold'>Preferences</Label>
              <div className='flex items-center space-x-2'>
                <Checkbox
                  id='check-terms'
                  checked={checkedItems.terms}
                  onCheckedChange={(checked) =>
                    setCheckedItems((s) => ({ ...s, terms: Boolean(checked) }))
                  }
                />
                <Label htmlFor='check-terms'>Accept terms of service</Label>
              </div>
              <div className='flex items-center space-x-2'>
                <Checkbox
                  id='check-updates'
                  checked={checkedItems.updates}
                  onCheckedChange={(checked) =>
                    setCheckedItems((s) => ({
                      ...s,
                      updates: Boolean(checked),
                    }))
                  }
                />
                <Label htmlFor='check-updates'>Weekly digest emails</Label>
              </div>
              <div className='flex items-center space-x-2'>
                <Checkbox
                  id='check-beta'
                  checked={checkedItems.beta}
                  onCheckedChange={(checked) =>
                    setCheckedItems((s) => ({ ...s, beta: Boolean(checked) }))
                  }
                />
                <Label htmlFor='check-beta'>Enable beta features</Label>
              </div>
            </div>

            <div className='space-y-3'>
              <Label className='text-sm font-semibold'>Billing Tier</Label>
              <RadioGroup value={plan} onValueChange={setPlan}>
                <div className='flex items-center space-x-2'>
                  <RadioGroupItem value='starter' id='plan-starter' />
                  <Label htmlFor='plan-starter'>Starter ($19/mo)</Label>
                </div>
                <div className='flex items-center space-x-2'>
                  <RadioGroupItem value='pro' id='plan-pro' />
                  <Label htmlFor='plan-pro'>Pro ($49/mo)</Label>
                </div>
                <div className='flex items-center space-x-2'>
                  <RadioGroupItem value='enterprise' id='plan-enterprise' />
                  <Label htmlFor='plan-enterprise'>Enterprise (Custom)</Label>
                </div>
              </RadioGroup>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Toggle Switches</CardTitle>
            <CardDescription>
              Interactive switches for real-time notification settings.
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='flex items-center justify-between rounded-lg border p-3'>
              <div>
                <Label htmlFor='sw-email'>Email Alerts</Label>
                <p className='text-muted-foreground text-xs'>
                  Receive invoice and system status notifications.
                </p>
              </div>
              <Switch
                id='sw-email'
                checked={notifications.email}
                onCheckedChange={(checked) =>
                  setNotifications((s) => ({ ...s, email: checked }))
                }
              />
            </div>
            <div className='flex items-center justify-between rounded-lg border p-3'>
              <div>
                <Label htmlFor='sw-sms'>SMS Two-Factor</Label>
                <p className='text-muted-foreground text-xs'>
                  Verify sign-ins with one-time SMS passcodes.
                </p>
              </div>
              <Switch
                id='sw-sms'
                checked={notifications.sms}
                onCheckedChange={(checked) =>
                  setNotifications((s) => ({ ...s, sms: checked }))
                }
              />
            </div>
            <div className='flex items-center justify-between rounded-lg border p-3'>
              <div>
                <Label htmlFor='sw-marketing'>Product Announcements</Label>
                <p className='text-muted-foreground text-xs'>
                  Occasional release notes and feature highlights.
                </p>
              </div>
              <Switch
                id='sw-marketing'
                checked={notifications.marketing}
                onCheckedChange={(checked) =>
                  setNotifications((s) => ({ ...s, marketing: checked }))
                }
              />
            </div>
          </CardContent>
          <CardFooter className='justify-end gap-2'>
            <Button
              variant='outline'
              onClick={() => toast.info('Form values reset to defaults.')}
            >
              Reset
            </Button>
            <Button
              onClick={() =>
                toast.success(
                  `Saved settings (Plan: ${plan}, Country: ${country.toUpperCase()})`
                )
              }
            >
              <Upload className='mr-2 h-4 w-4' />
              Save Elements
            </Button>
          </CardFooter>
        </Card>
      </div>
    </NextAdminPageShell>
  )
}

export function FormLayoutsPage() {
  const [contactName, setContactName] = React.useState('')
  const [contactEmail, setContactEmail] = React.useState('')
  const [signInEmail, setSignInEmail] = React.useState('admin@nextadmin.dev')
  const [surveyRole, setSurveyRole] = React.useState('engineering')

  return (
    <NextAdminPageShell
      title='Form Layouts'
      description='Structured contact, sign-in, and multi-column profile & survey forms.'
      breadcrumb={['Forms', 'Form Layouts']}
    >
      <div className='grid gap-6 lg:grid-cols-2'>
        <Card>
          <CardHeader>
            <CardTitle>Contact Form</CardTitle>
            <CardDescription>
              Send a message to the support or operations team.
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='grid gap-4 sm:grid-cols-2'>
              <div className='space-y-2'>
                <Label htmlFor='contact-name'>Full Name</Label>
                <div className='relative'>
                  <User className='text-muted-foreground absolute top-2.5 left-3 h-4 w-4' />
                  <Input
                    id='contact-name'
                    className='pl-9'
                    placeholder='Jane Doe'
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                  />
                </div>
              </div>
              <div className='space-y-2'>
                <Label htmlFor='contact-email'>Email Address</Label>
                <div className='relative'>
                  <Mail className='text-muted-foreground absolute top-2.5 left-3 h-4 w-4' />
                  <Input
                    id='contact-email'
                    type='email'
                    className='pl-9'
                    placeholder='jane@company.com'
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className='space-y-2'>
              <Label>Priority</Label>
              <Select defaultValue='normal'>
                <SelectTrigger className='w-full'>
                  <SelectValue placeholder='Select priority' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='low'>Low — General Inquiry</SelectItem>
                  <SelectItem value='normal'>Normal — Standard Support</SelectItem>
                  <SelectItem value='high'>High — Urgent Incident</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='space-y-2'>
              <Label htmlFor='contact-message'>Message</Label>
              <Textarea
                id='contact-message'
                rows={4}
                placeholder='Describe how we can help...'
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button
              className='w-full'
              onClick={() =>
                toast.success(
                  `Message queued for ${contactName || 'Guest'} (${contactEmail || 'no-email'})`
                )
              }
            >
              Send Message
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sign In Card</CardTitle>
            <CardDescription>
              Compact authentication layout with remember-me option.
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='space-y-2'>
              <Label htmlFor='signin-email'>Work Email</Label>
              <Input
                id='signin-email'
                type='email'
                value={signInEmail}
                onChange={(e) => setSignInEmail(e.target.value)}
              />
            </div>
            <div className='space-y-2'>
              <div className='flex items-center justify-between'>
                <Label htmlFor='signin-password'>Password</Label>
                <button
                  type='button'
                  className='text-primary text-xs hover:underline'
                  onClick={() =>
                    toast.info('Password reset link sent to your email.')
                  }
                >
                  Forgot password?
                </button>
              </div>
              <Input
                id='signin-password'
                type='password'
                defaultValue='••••••••••••'
              />
            </div>
            <div className='flex items-center space-x-2'>
              <Checkbox id='remember-me' defaultChecked />
              <Label htmlFor='remember-me'>Keep me signed in for 30 days</Label>
            </div>
          </CardContent>
          <CardFooter className='flex-col gap-2'>
            <Button
              className='w-full'
              onClick={() => toast.success(`Signed in as ${signInEmail}`)}
            >
              Sign In
            </Button>
            <Button
              variant='outline'
              className='w-full'
              onClick={() => toast.info('SSO authentication initiated.')}
            >
              Continue with SSO
            </Button>
          </CardFooter>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Multi-Column Profile & Survey Form</CardTitle>
          <CardDescription>
            Responsive multi-column form layout for onboarding and team surveys.
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-6'>
          <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            <div className='space-y-2'>
              <Label htmlFor='survey-first'>First Name</Label>
              <Input id='survey-first' defaultValue='Alex' />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='survey-last'>Last Name</Label>
              <Input id='survey-last' defaultValue='Morgan' />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='survey-phone'>Phone Number</Label>
              <Input id='survey-phone' defaultValue='+1 (555) 234-5678' />
            </div>
            <div className='space-y-2'>
              <Label>Department</Label>
              <Select defaultValue='product'>
                <SelectTrigger className='w-full'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='product'>Product & Design</SelectItem>
                  <SelectItem value='engineering'>Engineering</SelectItem>
                  <SelectItem value='operations'>Operations</SelectItem>
                  <SelectItem value='finance'>Finance</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='space-y-2'>
              <Label>Experience Level</Label>
              <Select defaultValue='senior'>
                <SelectTrigger className='w-full'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='junior'>Junior (1-2 yrs)</SelectItem>
                  <SelectItem value='mid'>Mid-Level (3-5 yrs)</SelectItem>
                  <SelectItem value='senior'>Senior (5+ yrs)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='space-y-2'>
              <Label htmlFor='survey-city'>Office Location</Label>
              <Input id='survey-city' defaultValue='San Francisco, CA' />
            </div>
          </div>

          <div className='grid gap-6 md:grid-cols-2'>
            <div className='space-y-3'>
              <Label>Primary Focus Area</Label>
              <RadioGroup
                value={surveyRole}
                onValueChange={setSurveyRole}
                className='grid grid-cols-2 gap-2'
              >
                <div className='flex items-center space-x-2 rounded-md border p-2.5'>
                  <RadioGroupItem value='engineering' id='focus-eng' />
                  <Label htmlFor='focus-eng'>Engineering</Label>
                </div>
                <div className='flex items-center space-x-2 rounded-md border p-2.5'>
                  <RadioGroupItem value='design' id='focus-design' />
                  <Label htmlFor='focus-design'>UI / UX Design</Label>
                </div>
                <div className='flex items-center space-x-2 rounded-md border p-2.5'>
                  <RadioGroupItem value='analytics' id='focus-analytics' />
                  <Label htmlFor='focus-analytics'>Data Analytics</Label>
                </div>
                <div className='flex items-center space-x-2 rounded-md border p-2.5'>
                  <RadioGroupItem value='management' id='focus-mgmt' />
                  <Label htmlFor='focus-mgmt'>Management</Label>
                </div>
              </RadioGroup>
            </div>

            <div className='space-y-2'>
              <Label htmlFor='survey-bio'>Additional Comments</Label>
              <Textarea
                id='survey-bio'
                rows={4}
                placeholder='Share your workflow goals or tool preferences...'
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className='justify-end gap-2'>
          <Button variant='outline'>Cancel</Button>
          <Button
            onClick={() =>
              toast.success(`Profile & survey saved (Focus: ${surveyRole})`)
            }
          >
            Submit Profile
          </Button>
        </CardFooter>
      </Card>
    </NextAdminPageShell>
  )
}

import Link from 'next/link'

import { OrganizationSwitcher, UserButton } from '@clerk/nextjs'

import { ThemeToggle } from '@/components/theme/theme-toggle'

export default function Header() {
  return (
    <header className='border-b'>
      <div className='w-full container mx-auto p-4'>
        <div className='flex items-center justify-between gap-2'>
          <div className='text-xl sm:text-2xl font-semibold'>
            <Link href='/dashboard'>Tasks</Link>
          </div>
          <div className='flex items-center gap-4'>
            <OrganizationSwitcher />
            <UserButton />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}

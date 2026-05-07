import type { Metadata } from 'next'
import { Geist_Mono, Inter } from 'next/font/google'

import { ClerkProvider } from '@clerk/nextjs'

import { cn } from '@/lib/utils'

import { ThemeProvider } from '@/components/theme/theme-provider'
import Header from '@/components/header'

import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Tasks App',
  description: 'Tasks app with Clerk',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang='en'
      className={cn(
        'h-full antialiased font-sans',
        geistMono.variable,
        inter.variable,
      )}
      suppressHydrationWarning
    >
      <body className='min-h-full flex flex-col'>
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange
        >
          <ClerkProvider>
            <Header />
            <main className='w-full container mx-auto p-4 flex flex-col flex-1'>
              {children}
            </main>
          </ClerkProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

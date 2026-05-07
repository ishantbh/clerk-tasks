import Header from '@/components/header'

export default function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div>
      <Header />
      <main className='w-full container mx-auto p-4 flex flex-col flex-1'>
        {children}
      </main>
    </div>
  )
}

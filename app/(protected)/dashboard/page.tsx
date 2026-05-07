import { auth } from '@clerk/nextjs/server'

import CreateProject from '@/components/create-project'

export default async function Dashboard() {
  const { has } = await auth()

  const isAdmin = has({ role: 'org:admin' })

  return <div>{isAdmin && <CreateProject />}</div>
}

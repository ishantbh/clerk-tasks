import { Skeleton } from '@/components/ui/skeleton'

export default function ProjectListSkeleton() {
  return Array.from({ length: 5 }, (_, i) => (
    <Skeleton key={i} className='w-full h-full min-h-19' />
  ))
}

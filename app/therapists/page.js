'use client'

import { Suspense } from 'react'
import TherapistSearch from '@/components/TherapistSearch'

export default function TherapistsPage() {
  return (
    <Suspense fallback={<div style={{ paddingTop: '100px' }} className="text-center py-5">Loading...</div>}>
      <TherapistSearch />
    </Suspense>
  )
}

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

const PracticesLayout = ({
  children,
  merketingSlots,
  salesSlot
}: {
  children: React.ReactNode
  merketingSlots: React.ReactNode
  salesSlot: React.ReactNode
}) => {
  return (
    <div>

      <Link href="/development"><Button>development</Button></Link>
      <Link href="/marketing"><Button>marketing</Button></Link>
      <Link href="/sales"><Button>sales</Button></Link>
      <Link href="/marketing/setting"><Button>setting</Button></Link>

      <div className="max-w-7xl mx-auto grid grid-cols-2">

        <div className="flex gap-6 p-6">
  <div className="flex-1 bg-white p-5 rounded-2xl shadow-md">
    {merketingSlots}
  </div>

  <div className="flex-1 bg-white p-5 rounded-2xl shadow-md">
    {salesSlot}
  </div>
</div>

      </div>

      {children}

    </div>
  )
}

export default PracticesLayout
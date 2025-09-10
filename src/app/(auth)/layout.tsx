'use client'

import React from 'react'
import { useAccount } from '@/context/AccountContext'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAccount()

  if (!user) {
    return (
      <div>
        <h1>Please log in</h1>
        {children}
      </div>
    )
  }

  return (
    <div>
      {children}
    </div>
  )
}

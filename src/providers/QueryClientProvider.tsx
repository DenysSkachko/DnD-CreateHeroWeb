'use client'

import { ReactNode } from 'react'
import { QueryClient, QueryClientProvider as RQProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

export default function QueryClientProvider({ children }: { children: ReactNode }) {
  return <RQProvider client={queryClient}>{children}</RQProvider>
}

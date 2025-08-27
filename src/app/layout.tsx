import type { Metadata } from "next"
import "./globals.css"
import { AccountProvider } from '@/context/AccountContext'
import QueryClientProvider from '@/providers/QueryClientProvider'

export const metadata: Metadata = {
  title: "Dungeon&Dragons",
  description: "Generated your char",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AccountProvider>
          <QueryClientProvider>
            {children}
          </QueryClientProvider>
        </AccountProvider>
      </body>
    </html>
  )
}

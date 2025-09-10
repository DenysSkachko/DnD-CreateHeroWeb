import type { Metadata } from 'next'
import './globals.css'
import { AccountProvider } from '@/context/AccountContext'
import QueryClientProvider from '@/providers/QueryClientProvider'
import { ActiveHeroProvider } from '@/context/ActiveHeroContext'
import Header from '@/shared/Header'
import Toast from '@/shared/ui/Toast'

export const metadata: Metadata = {
  title: 'Dungeon&Dragons',
  description: 'Generated your char',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AccountProvider>
          <QueryClientProvider>
            <ActiveHeroProvider>
              <>
                <Header />
                <main className="min-h-screen">{children}</main>
                <Toast />
              </>
            </ActiveHeroProvider>
          </QueryClientProvider>
        </AccountProvider>
      </body>
    </html>
  )
}

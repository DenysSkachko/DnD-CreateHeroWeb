'use client'

import HeroList from '@/shared/HeroList'
import { useAccount } from '@/context/AccountContext'
import HeaderLink from '@/shared/ui/HeaderLink'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import ActionButton from '@/shared/ui/ActionButton'

export default function Header() {
  const { user, signInWithGoogle, signOut } = useAccount()
  const router = useRouter()

  return (
    <header className="fixed top-0 w-full flex justify-between items-center p-4 bg-dark text-white h-15 z-50">
      <div className="flex items-center justify-center sm:justify-between gap-4 w-full max-w-[1100px] mx-auto">
        <div className="flex items-center gap-4 ">
          <Link href="/">
            <ActionButton type="home" />
          </Link>
          {user && (
            <>
              <Link href="/hero">
                <ActionButton type="hero" />
              </Link>
              <Link href="/edit">
                <ActionButton type="edit" />
              </Link>
              <Link href="/new">
                <ActionButton type="add" />
              </Link>{' '}
            </>
          )}
        </div>
        <div className="flex items-center justify-end gap-4">
          {user ? (
            <>
              <HeroList />

              <div className="hidden md:flex h-11 bg-dark-hover rounded-md px-4 py-1 text-text-alt items-center text-md">
                {' '}
                {user.email}
              </div>

              <ActionButton type="delete" onClick={() => signOut()} />
            </>
          ) : (
            <button
              className="h-11 bg-dark-hover rounded-md px-4 py-1 flex items-center text-md text-accent justify-self-end"
              onClick={() => signInWithGoogle()}
            >
              Войти через Google
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

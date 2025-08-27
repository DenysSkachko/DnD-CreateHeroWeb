'use client'

import { useAccount } from '@/context/AccountContext'
import ActionButton from '@/ui/ActionButton'

export default function Header() {
  const { user, signInWithGoogle, signOut } = useAccount()

  return (
    <header className="flex justify-between items-center p-4 bg-gray-900 text-white">
      <h1 className="text-xl font-bold">Denya Wolverine</h1>

      {user ? (
        <div className="flex items-center gap-4">
          <p className="text-gray-300">Привет, {user.email}</p>
          <ActionButton type="cancel" onClick={() => signOut()}>
          </ActionButton>
        </div>
      ) : (
        <ActionButton type="add" onClick={() => signInWithGoogle()}>
        </ActionButton>
      )}
    </header>
  )
}

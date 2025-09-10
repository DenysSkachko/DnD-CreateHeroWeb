'use client'

import { useToastStore } from '@/store/useToastStore'
import { useEffect, useState } from 'react'

const colors: Record<string, string> = {
  success: 'bg-green-500',
  error: 'bg-red-500',
  info: 'bg-blue-500',
}

interface ToastItemProps {
  id: string
  message: string
  type: 'success' | 'error' | 'info'
  onRemove: (id: string) => void
}

const ToastItem = ({ id, message, type, onRemove }: ToastItemProps) => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
    const timer = setTimeout(() => setVisible(false), 5000)
    const removeTimer = setTimeout(() => onRemove(id), 5500)
    return () => {
      clearTimeout(timer)
      clearTimeout(removeTimer)
    }
  }, [id, onRemove])

  return (
    <div
      className={`
        text-white px-4 py-2 rounded shadow flex justify-between items-center gap-2
        transform transition-all duration-500
        ${colors[type]}
        ${visible ? 'opacity-100 -translate-y-10' : 'opacity-0 translate-y-0'}
      `}
    >
      <span>{message}</span>
      <button className="text-white font-bold" onClick={() => setVisible(false)}>
        ×
      </button>
    </div>
  )
}

const Toast = () => {
  const { toasts, removeToast } = useToastStore()

  return (
    <div className="fixed bottom-4 right-4 flex flex-col gap-2 z-50">
      {toasts.map((t) => (
        <ToastItem
          key={t.id}
          id={t.id}
          message={t.message}
          type={t.type}
          onRemove={removeToast}
        />
      ))}
    </div>
  )
}

export default Toast

import React, { ReactNode } from 'react'

interface FormContainerProps {
  children: ReactNode
}

export const FormContainer = ({ children }: FormContainerProps) => {
  return <div className="flex flex-col gap-3 w-full">{children}</div>
}

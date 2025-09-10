import { type ButtonHTMLAttributes, ReactNode } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: 'dark' | 'accent' | 'accenthover' | 'alt'
}

const Button = ({ children, className = '', variant = 'alt', ...props }: Props) => {
  let baseStyles =
    'rounded-md font-bold px-10 py-2 w-full text-xl transition  cursor-pointer'

  let variantStyles = ''
  switch (variant) {
    case 'dark':
      variantStyles = 'bg-dark-hover text-light hover:bg-dark '
      break
    case 'alt':
      variantStyles = 'bg-alt text-white hover:bg-accent-hover '
      break
    case 'accenthover':
      variantStyles = 'bg-accent-hover text-white hover:bg-accent '
      break
      case 'accent':
      variantStyles = 'bg-accent text-white hover:bg-accent '
      break
  }

  return (
    <button className={`${baseStyles} ${variantStyles} ${className}`} {...props}>
      {children}
    </button>
  )
}

export default Button

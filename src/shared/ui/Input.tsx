import { type InputHTMLAttributes, useRef, useEffect } from "react"

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
}

const Input = ({ className = "", label, id, type, ...props }: Props) => {
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.dataset.customInput = "true"
    }
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()

      const inputs = Array.from(
        document.querySelectorAll<HTMLInputElement>("input[data-custom-input='true']")
      ).filter(input => input.type !== "file")

      const index = inputs.indexOf(e.currentTarget)
      const next = inputs[index + 1]

      if (next) {
        next.focus()
      }
    }
  }

  const numberStyles =
    type === "number"
      ? "appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      : ""

  return (
    <div className="flex flex-col relative">
      {label && (
        <label
          htmlFor={id}
          className="absolute -top-2 right-1 bg-alt rounded px-3 text-sm font-medium text-light z-40"
        >
          {label}
        </label>
      )}
      <input
        ref={inputRef}
        id={id}
        type={type}
        onKeyDown={handleKeyDown}
        className={`w-full bg-dark-hover rounded-md font-bold px-5 py-2 text-xl focus:outline-none border border-transparent focus:border-alt focus:scale-[1.02] focus:bg-dark-alt transition-all duration-300 ${numberStyles} ${className}`}
        {...props}
      />
    </div>
  )
}

export default Input

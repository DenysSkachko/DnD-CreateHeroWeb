import type { ButtonHTMLAttributes, JSX } from "react"
import { FaCheck, FaBan, FaPlus, FaArrowLeft, FaPencilAlt } from "react-icons/fa"

type ActionButtonType = "edit" | "delete" | "add" | "save" | "cancel"

type ActionButtonProps = {
  type: ActionButtonType
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"]
  className?: string
  disabled?: boolean 
}

const ActionButton = ({ type, onClick, className = "", disabled = false }: ActionButtonProps) => {
  const icons: Record<ActionButtonType, JSX.Element> = {
    edit: <FaPencilAlt />,
    delete: <FaBan />,
    add: <FaPlus />,
    save: <FaCheck />,
    cancel: <FaArrowLeft />,
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}  
      className={`w-11 h-11 bg-dark-hover text-3xl text-accent rounded-md flex items-center justify-center cursor-pointer 
        ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
    >
      {icons[type]}
    </button>
  )
}

export default ActionButton

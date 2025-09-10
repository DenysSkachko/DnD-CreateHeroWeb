type HeaderLinkProps = {
    onClick?: () => void
    children: React.ReactNode
}

export default function HeaderLink( { onClick, children }: HeaderLinkProps ) {
  return (
    <button
      className="flex h-11 items-center gap-2 px-3 py-2 rounded-md bg-dark-alt text-sm font-medium"
      onClick={onClick}
    >
      {children}
    </button>
  )
}

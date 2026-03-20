import { NavLink as RouterNavLink, type NavLinkProps } from 'react-router-dom'

import { cn } from '@/lib/utils'

type Props = Omit<NavLinkProps, 'className'> & {
  className?: string
}

function NavLink({ className, ...props }: Props) {
  return (
    <RouterNavLink
      className={({ isActive }) =>
        cn(
          'rounded-md px-3 py-2 text-sm font-medium transition-colors',
          isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
          className,
        )
      }
      {...props}
    />
  )
}

export { NavLink }

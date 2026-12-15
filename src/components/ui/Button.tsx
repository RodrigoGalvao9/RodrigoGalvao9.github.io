import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary'

const base =
  'inline-flex min-h-11 items-center justify-center rounded-md px-5 py-3 font-medium transition-colors'

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-on-accent hover:opacity-90',
  secondary: 'border border-line-strong text-fg hover:border-accent hover:text-accent',
}

type AnchorProps = { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className'>
type NativeButtonProps = { href?: undefined } & Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'className'
>
type ButtonProps = (AnchorProps | NativeButtonProps) & {
  variant?: Variant
  children: ReactNode
}

/** Renders a link when `href` is given, otherwise a button. */
export function Button({ variant = 'primary', children, ...props }: ButtonProps) {
  const className = `${base} ${variants[variant]}`

  if (props.href !== undefined) {
    return (
      <a {...props} className={className}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" {...props} className={className}>
      {children}
    </button>
  )
}

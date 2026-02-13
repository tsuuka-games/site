import type { ButtonHTMLAttributes } from 'react'

import './Button.css'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type ButtonSize = 'md' | 'lg'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

function Button({
  className = '',
  variant = 'primary',
  size = 'md',
  ...props
}: ButtonProps) {
  const classes = ['btn', `btn--${variant}`, `btn--${size}`, className]
    .filter(Boolean)
    .join(' ')

  return <button className={classes} {...props} />
}

export default Button

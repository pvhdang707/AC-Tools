import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import cn from "../../utils/cn"

const inputVariants = cva(
  "flex items-center gap-2 rounded-lg border border-transparent bg-[#f3fafa] text-sm text-[#6b7a84] shadow-sm transition focus-within:border-[#00aead]/60 focus-within:ring-2 focus-within:ring-[#00aead]/25 disabled:cursor-not-allowed disabled:opacity-60 " ,
  {
    variants: {
      size: {
        sm: "h-10 px-3",
        default: "h-11 px-4",
        lg: "h-12 px-4",
      },
      tone: {
        default: "",
        outline: "border-[#d7e7ea]",
      },
    },
    defaultVariants: {
      size: "default",
      tone: "default",
    },
  }
)

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
  leftIcon?: React.ReactNode
  inputClassName?: string
  rightIcon?: React.ReactNode
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { className, inputClassName, leftIcon, rightIcon, size, tone, type = "text", ...props },
    ref
  ) => {
    return (
      <div className={cn(inputVariants({ size, tone }), className)}>
        {leftIcon ? (
          <span className="text-[#8da1a8]">{leftIcon}</span>
        ) : null}
        <input
          type={type}
          className={cn(
            "flex-1 border-0 bg-transparent text-inherit placeholder:text-[#b3c5cc] focus-visible:outline-none",
            inputClassName
          )}
          ref={ref}
          {...props}
        />
        {rightIcon ? (
          <span className="text-[#8da1a8]">{rightIcon}</span>
        ) : null}
      </div>
    )
  }
)
Input.displayName = "Input"

export { Input, inputVariants }
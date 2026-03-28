import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import cn from "../../utils/cn"

const iconSources = {
  default: "/icons/Type=Dashboard.svg",
  dashboard: "/icons/Type=Dashboard.svg",
  listNFT: "/icons/Type=List NFT.svg",
  github: "/icons/Type=github.svg",
  telegram: "/icons/Type=Tele.svg",
  x: "/icons/Type=Twitter.svg",
  logout: "/icons/Type=Log out.svg",
  profile: "/icons/Type=Profile.svg",
  nft: "/icons/Type=NFT.svg",
  list: "/icons/Type=List.svg",
  token: "/icons/Type=Token.svg",
  web: "/icons/Type=web.svg",
  discord: "/icons/Type=discord.svg",
  eyeOff: "/icons/eye-off.svg",
  eye: "/icons/eye.svg",
  copy: "/icons/copy.svg",
  trendingUp: "/icons/trending-up.svg",
  trendingDown: "/icons/trending-down.svg",
  chartColumn: "/icons/chart-col.svg",
  arrowDown: "/icons/arrow-down.svg",
  upload: "/icons/upload.svg",
}

const iconVariants = cva("inline-block object-contain cursor-pointer", {
  variants: {
    variant: {
      default: "",
      dashboard: "",
      listNFT: "",
      github: "",
      telegram: "",
      x: "",
      logout: "",
      profile: "",
      nft: "",
      list: "",
      token: "",
      web: "",
      discord: "",
      eyeOff: "",
      eye: "",
      copy: "",
      trendingUp: "",
      trendingDown: "",
      chartColumn: "",
      arrowDown: "",
      upload: "",
    },
    size: {
      sm: "w-4 h-4",
      default: "w-5 h-5",
      lg: "w-6 h-6",
      icon: "w-10 h-10",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
})

export interface IconProps
  extends React.ImgHTMLAttributes<HTMLImageElement>,
    VariantProps<typeof iconVariants> {
  asChild?: boolean
}

const Icon = React.forwardRef<HTMLImageElement, IconProps>(
  ({ className, variant, size, asChild = false, alt, ...props }, ref) => {
    const Comp = asChild ? Slot : "img"
    const source = iconSources[variant ?? "default"]

    if (!source) {
      return null
    }

    return (
      <Comp
        className={cn(iconVariants({ variant, size, className }))}
        ref={ref}
        src={source}
        alt={alt ?? variant ?? "icon"}
        {...props}
      />
    )
  }
)

Icon.displayName = "Icon"

export { Icon, iconVariants }

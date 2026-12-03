import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer disabled:pointer-events-none disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#078747] min-h-[44px]",
  {
    variants: {
      variant: {
        primary: "bg-[#078747] text-white hover:bg-[#056B38] shadow-xs",
        green: "bg-[#078747] text-white hover:bg-[#056B38] shadow-xs",
        secondary: "bg-[#790208] text-white hover:bg-[#5E0207] shadow-xs",
        outline:
          "border border-[#078747]/35 bg-white text-[#078747] hover:bg-[#078747]/8 hover:border-[#078747]",
        outlineGreen:
          "border border-[#078747]/35 bg-white text-[#078747] hover:bg-[#078747]/8 hover:border-[#078747]",
        outlineSecondary:
          "border border-[#790208]/35 bg-white text-[#790208] hover:bg-[#790208]/8 hover:border-[#790208]",
        softBurgundy:
          "bg-[#790208]/8 text-[#790208] border border-[#790208]/20 hover:bg-[#790208] hover:text-white",
        softGreen:
          "bg-[#078747]/10 text-[#078747] border border-[#078747]/20 hover:bg-[#078747] hover:text-white",
        white: "bg-white text-[#078747] hover:bg-[#F8FAF8] shadow-xs",
        ghost: "text-[#202923] hover:bg-[#078747]/8 hover:text-[#078747]",
      },
      size: {
        sm: "min-h-[40px] px-4 py-2 text-sm",
        md: "min-h-[46px] px-5 py-2.5 text-sm sm:text-base",
        lg: "min-h-[52px] px-7 py-3 text-base",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, type = "button", ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        {...(!asChild ? { type } : {})}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

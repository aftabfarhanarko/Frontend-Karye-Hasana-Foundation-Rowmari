import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer disabled:pointer-events-none disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#078747] min-h-[44px]",
  {
    variants: {
      variant: {
        primary: "bg-[#078747] text-white hover:bg-[#064B36] active:bg-[#032D23] shadow-sm",
        dark: "bg-[#064B36] text-white hover:bg-[#032D23] shadow-sm",
        red: "bg-[#C62832] text-white hover:bg-[#a61f28] shadow-sm",
        gold: "bg-[#E6B85C] text-[#202923] hover:bg-[#d8a748] font-bold shadow-sm",
        outline:
          "border border-[#078747]/35 bg-white text-[#064B36] hover:bg-[#078747]/8 hover:border-[#078747]",
        softGreen:
          "bg-[#EBF5EF] text-[#064B36] border border-[#078747]/20 hover:bg-[#078747] hover:text-white",
        white: "bg-white text-[#064B36] hover:bg-[#F8FAF8] shadow-sm",
        ghost: "text-[#202923] hover:bg-[#078747]/10 hover:text-[#064B36]",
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

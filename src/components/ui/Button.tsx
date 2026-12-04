import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-colors duration-200 cursor-pointer disabled:pointer-events-none disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A50016] min-h-[44px]",
  {
    variants: {
      variant: {
        primary: "bg-[#A50016] text-white hover:bg-[#8A0012] shadow-xs",
        secondary: "bg-[#009B55] text-white hover:bg-[#008046] shadow-xs",
        green: "bg-[#009B55] text-white hover:bg-[#008046] shadow-xs",
        outline:
          "border border-[#A50016] bg-white text-[#A50016] hover:bg-[#A50016]/5",
        outlineGreen:
          "border border-[#009B55] bg-white text-[#009B55] hover:bg-[#009B55]/5",
        outlineSecondary:
          "border border-[#A50016] bg-white text-[#A50016] hover:bg-[#A50016]/5",
        softBurgundy:
          "bg-[#A50016]/8 text-[#A50016] border border-[#A50016]/25 hover:bg-[#A50016] hover:text-white",
        softGreen:
          "bg-[#009B55]/10 text-[#009B55] border border-[#009B55]/25 hover:bg-[#009B55] hover:text-white",
        white: "bg-white text-[#A50016] hover:bg-[#FAFAF7] shadow-xs",
        ghost: "text-[#334155] hover:bg-[#FAFAF7] hover:text-[#A50016]",
      },
      size: {
        sm: "min-h-[40px] px-4 py-2 text-sm",
        md: "min-h-[44px] px-5 py-2.5 text-sm sm:text-base",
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

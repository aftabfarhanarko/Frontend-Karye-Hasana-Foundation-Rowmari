import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer disabled:pointer-events-none disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#790208] min-h-[44px]",
  {
    variants: {
      variant: {
        primary: "bg-[#790208] text-white hover:bg-[#58030B] shadow-xs",
        dark: "bg-[#58030B] text-white hover:bg-[#3f0207] shadow-xs",
        green: "bg-[#038D48] text-white hover:bg-[#027139] shadow-xs",
        outline:
          "border border-[#790208]/35 bg-white text-[#790208] hover:bg-[#790208]/6 hover:border-[#790208]",
        outlineGreen:
          "border border-[#038D48]/35 bg-white text-[#038D48] hover:bg-[#038D48]/8 hover:border-[#038D48]",
        softBurgundy:
          "bg-[#790208]/8 text-[#790208] border border-[#790208]/20 hover:bg-[#790208] hover:text-white",
        softGreen:
          "bg-[#038D48]/10 text-[#038D48] border border-[#038D48]/20 hover:bg-[#038D48] hover:text-white",
        white: "bg-white text-[#58030B] hover:bg-[#F8F5F2] shadow-xs",
        ghost: "text-[#1F1718] hover:bg-[#790208]/8 hover:text-[#790208]",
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

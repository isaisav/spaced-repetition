import { cn } from "@/app/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  "px-4 py-2 transition-all duration-150 ring rounded-sm cursor-pointer shadow-slate-500 hover:shadow-xl/30",
  {
    variants: {
      variant: {
        default: "hover:ring-2 ring-slate-600 hover:ring-slate-600/90",
        destructive: "ring-red-600 hover:bg-red-600",
        ghost: "hover:bg-slate-600/90",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export function Button({
  className,
  variant,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>) {
  return (
    <button className={cn(buttonVariants({ variant, className }))} {...props} />
  );
}

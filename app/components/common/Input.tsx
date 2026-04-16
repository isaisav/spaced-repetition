import { cn } from "@/app/lib/utils";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "w-full border px-2 py-1 rounded-sm outline-1 outline-black hover:ring-2 focus:ring-2 transition-all duration-150",
        className
      )}
      {...props}
    />
  );
}

import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5", className)}
      {...props}
    />
  );
}

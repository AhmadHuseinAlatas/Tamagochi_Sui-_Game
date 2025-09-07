import * as React from "react"
import { cn } from "@/lib/utils"

function Progress({
  className,
  value,
  color = "bg-primary",
  ...props
}: React.ComponentProps<"div"> & { value?: number; color?: string }) {
  return (
    <div
      data-slot="progress"
      className={cn(
        "relative h-3 w-full overflow-hidden rounded-full bg-muted transition-all",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "h-full w-0 rounded-full transition-all duration-500 ease-in-out",
          color,
          "group-hover:animate-pulse"
        )}
        style={{ width: `${value || 0}%` }}
      />

      {/* Efek Hover Glow */}
      <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute inset-0 blur-md bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-gradient-x"></div>
      </div>
    </div>
  )
}

export { Progress }

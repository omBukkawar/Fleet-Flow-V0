import { cn } from "@/lib/utils"

type StatusVariant = "ready" | "in-shop" | "on-trip" | "pending" | "completed" | "in-progress" | "cancelled" | "on-duty" | "off-duty" | "suspended"

const variantStyles: Record<StatusVariant, string> = {
  "ready": "bg-success/10 text-success",
  "in-shop": "bg-warning/10 text-warning-foreground",
  "on-trip": "bg-primary/10 text-primary",
  "pending": "bg-warning/10 text-warning-foreground",
  "completed": "bg-success/10 text-success",
  "in-progress": "bg-primary/10 text-primary",
  "cancelled": "bg-destructive/10 text-destructive",
  "on-duty": "bg-success/10 text-success",
  "off-duty": "bg-muted text-muted-foreground",
  "suspended": "bg-destructive/10 text-destructive",
}

interface StatusBadgeProps {
  status: StatusVariant
  label?: string
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const displayLabel = label || status.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium capitalize", variantStyles[status])}>
      <span className={cn("h-1.5 w-1.5 rounded-full", 
        status === "ready" || status === "completed" || status === "on-duty" ? "bg-success" :
        status === "in-shop" || status === "pending" ? "bg-warning" :
        status === "on-trip" || status === "in-progress" ? "bg-primary" :
        status === "cancelled" || status === "suspended" ? "bg-destructive" :
        "bg-muted-foreground"
      )} />
      {displayLabel}
    </span>
  )
}

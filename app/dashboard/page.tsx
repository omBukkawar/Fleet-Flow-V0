"use client"

import { useState } from "react"
import { Truck, AlertTriangle, Package, TrendingUp, Search, Filter } from "lucide-react"
import { KpiCard } from "@/components/kpi-card"
import { PageHeader } from "@/components/page-header"
import { StatusBadge } from "@/components/status-badge"
import Link from "next/link"

const kpis = [
  { title: "Active Fleet", value: 220, icon: Truck, subtitle: "Vehicles on the road", trend: { value: "+5%", positive: true } },
  { title: "Maintenance Alerts", value: 18, icon: AlertTriangle, subtitle: "Vehicles needing attention", trend: { value: "+3", positive: false } },
  { title: "Pending Cargo", value: 10, icon: Package, subtitle: "Deliveries waiting for a driver" },
  { title: "Utilization Rate", value: "87%", icon: TrendingUp, subtitle: "Fleet capacity in use", trend: { value: "+2.1%", positive: true } },
]

type VehicleStatus = "ready" | "on-trip" | "in-shop"

const vehicles = [
  { id: "V-001", plate: "AB-1234", vehicle: "Volvo FH16", driver: "John Miller", type: "Truck", status: "on-trip" as VehicleStatus },
  { id: "V-002", plate: "CD-5678", vehicle: "Mercedes Actros", driver: "Sarah Chen", type: "Truck", status: "ready" as VehicleStatus },
  { id: "V-003", plate: "EF-9012", vehicle: "Scania R450", driver: "Unassigned", type: "Truck", status: "in-shop" as VehicleStatus },
  { id: "V-004", plate: "GH-3456", vehicle: "MAN TGX", driver: "David Park", type: "Truck", status: "on-trip" as VehicleStatus },
  { id: "V-005", plate: "IJ-7890", vehicle: "DAF XF", driver: "Lisa Wang", type: "Van", status: "ready" as VehicleStatus },
  { id: "V-006", plate: "KL-1122", vehicle: "Iveco Stralis", driver: "Unassigned", type: "Truck", status: "ready" as VehicleStatus },
  { id: "V-007", plate: "MN-3344", vehicle: "Renault T High", driver: "Mike Ross", type: "Truck", status: "on-trip" as VehicleStatus },
  { id: "V-008", plate: "OP-5566", vehicle: "Volvo FMX", driver: "Unassigned", type: "Van", status: "in-shop" as VehicleStatus },
]

const typeFilters = ["All", "Truck", "Van"]
const statusFilters: ("All" | VehicleStatus)[] = ["All", "ready", "on-trip", "in-shop"]

export default function DashboardPage() {
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState<"All" | VehicleStatus>("All")

  const filtered = vehicles.filter((v) => {
    const matchSearch =
      v.vehicle.toLowerCase().includes(search.toLowerCase()) ||
      v.plate.toLowerCase().includes(search.toLowerCase()) ||
      v.driver.toLowerCase().includes(search.toLowerCase())
    const matchType = typeFilter === "All" || v.type === typeFilter
    const matchStatus = statusFilter === "All" || v.status === statusFilter
    return matchSearch && matchType && matchStatus
  })

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Dashboard"
        description="Overview of your fleet operations"
        actions={
          <div className="flex gap-2">
            <Link
              href="/dashboard/trips"
              className="inline-flex items-center justify-center h-9 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              New Trip
            </Link>
            <Link
              href="/dashboard/vehicles"
              className="inline-flex items-center justify-center h-9 rounded-lg border border-border bg-card px-4 text-sm font-medium text-card-foreground hover:bg-secondary transition-colors"
            >
              Add Vehicle
            </Link>
          </div>
        }
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <KpiCard key={kpi.title} {...kpi} />
        ))}
      </div>

      {/* Sorting Table */}
      <div className="rounded-xl border border-border bg-card">
        <div className="flex flex-col gap-3 p-4 border-b border-border sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-base font-semibold text-card-foreground">Fleet Status</h2>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search vehicles..."
                className="h-9 w-full sm:w-[200px] rounded-lg border border-input bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <select
                className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                aria-label="Filter by type"
              >
                {typeFilters.map((t) => (
                  <option key={t} value={t}>{t === "All" ? "All Types" : t}</option>
                ))}
              </select>
              <select
                className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as "All" | VehicleStatus)}
                aria-label="Filter by status"
              >
                {statusFilters.map((s) => (
                  <option key={s} value={s}>
                    {s === "All" ? "All Status" : s.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase())}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Plate</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Vehicle</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Driver</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Type</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => (
                <tr key={v.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                  <td className="px-4 py-3 text-sm font-mono text-muted-foreground">{v.id}</td>
                  <td className="px-4 py-3 text-sm font-medium text-card-foreground">{v.plate}</td>
                  <td className="px-4 py-3 text-sm text-card-foreground">{v.vehicle}</td>
                  <td className="px-4 py-3 text-sm text-card-foreground">{v.driver}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{v.type}</td>
                  <td className="px-4 py-3"><StatusBadge status={v.status} /></td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-sm text-muted-foreground">
                    No vehicles match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-border">
          <span className="text-xs text-muted-foreground">
            Showing {filtered.length} of {vehicles.length} vehicles
          </span>
        </div>
      </div>
    </div>
  )
}

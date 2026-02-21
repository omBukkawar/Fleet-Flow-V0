"use client"

import { useState } from "react"
import { Search, ShieldCheck } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { StatusBadge } from "@/components/status-badge"

interface Driver {
  id: string
  name: string
  license: string
  expiry: string
  completionRate: string
  safetyScore: number
  complaints: number
  dutyStatus: "on-duty" | "off-duty" | "suspended"
}

const drivers: Driver[] = [
  { id: "D-001", name: "John Miller", license: "DL-25223", expiry: "2027-06-15", completionRate: "42%", safetyScore: 94, complaints: 0, dutyStatus: "on-duty" },
  { id: "D-002", name: "Sarah Chen", license: "DL-24173", expiry: "2026-11-20", completionRate: "42%", safetyScore: 91, complaints: 1, dutyStatus: "on-duty" },
  { id: "D-003", name: "David Park", license: "DL-28528", expiry: "2026-04-08", completionRate: "45%", safetyScore: 87, complaints: 2, dutyStatus: "off-duty" },
  { id: "D-004", name: "Lisa Wang", license: "DL-21890", expiry: "2027-02-28", completionRate: "38%", safetyScore: 96, complaints: 0, dutyStatus: "on-duty" },
  { id: "D-005", name: "Mike Ross", license: "DL-23455", expiry: "2026-08-10", completionRate: "40%", safetyScore: 78, complaints: 3, dutyStatus: "suspended" },
]

const statusFilters: ("All" | "on-duty" | "off-duty" | "suspended")[] = ["All", "on-duty", "off-duty", "suspended"]

export default function DriversPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<"All" | "on-duty" | "off-duty" | "suspended">("All")

  const filtered = drivers.filter((d) => {
    const matchSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.license.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === "All" || d.dutyStatus === statusFilter
    return matchSearch && matchStatus
  })

  const getSafetyColor = (score: number) => {
    if (score >= 90) return "text-success"
    if (score >= 80) return "text-warning-foreground"
    return "text-destructive"
  }

  const isExpiringSoon = (expiry: string) => {
    const exp = new Date(expiry)
    const now = new Date()
    const diff = exp.getTime() - now.getTime()
    const days = diff / (1000 * 60 * 60 * 24)
    return days <= 90
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Driver Performance & Safety"
        description="Monitor driver profiles, safety scores, and duty status"
      />

      {/* Safety Info */}
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex items-start gap-3">
        <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
        <div className="text-sm text-foreground">
          <strong>Safety Code:</strong> If a driver{"'"}s license expires, the system automatically locks them out.
          They won{"'"}t be assignable to new trips until their license is renewed.
          Safety Scores are calculated based on trip completion rates, on-time delivery, and reported incidents.
        </div>
      </div>

      {/* Drivers Table */}
      <div className="rounded-xl border border-border bg-card">
        <div className="flex flex-col gap-3 p-4 border-b border-border sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-base font-semibold text-card-foreground">Driver Profiles</h2>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search drivers..."
                className="h-9 w-[200px] rounded-lg border border-input bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
              aria-label="Filter by duty status"
            >
              {statusFilters.map((s) => (
                <option key={s} value={s}>
                  {s === "All" ? "All Status" : s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">License</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Expiry</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Completion Rate</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Safety Score</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Complaints</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Duty Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d) => (
                <tr key={d.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                        {d.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <span className="text-sm font-medium text-card-foreground">{d.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm font-mono text-muted-foreground">{d.license}</td>
                  <td className="px-4 py-3">
                    <span className={`text-sm ${isExpiringSoon(d.expiry) ? "text-destructive font-medium" : "text-muted-foreground"}`}>
                      {d.expiry}
                      {isExpiringSoon(d.expiry) && (
                        <span className="ml-1 text-xs text-destructive">(expiring soon)</span>
                      )}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-card-foreground">{d.completionRate}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-16 rounded-full bg-muted overflow-hidden">
                        <div
                          className={`h-full rounded-full ${d.safetyScore >= 90 ? "bg-success" : d.safetyScore >= 80 ? "bg-warning" : "bg-destructive"}`}
                          style={{ width: `${d.safetyScore}%` }}
                        />
                      </div>
                      <span className={`text-sm font-medium ${getSafetyColor(d.safetyScore)}`}>{d.safetyScore}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-card-foreground">{d.complaints}</td>
                  <td className="px-4 py-3"><StatusBadge status={d.dutyStatus} /></td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-sm text-muted-foreground">
                    No drivers match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

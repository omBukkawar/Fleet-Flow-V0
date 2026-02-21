"use client"

import { useState } from "react"
import { Plus, X, Search } from "lucide-react"
import { PageHeader } from "@/components/page-header"

interface ServiceLog {
  id: string
  logId: string
  vehicle: string
  issueService: string
  date: string
  cost: string
  status: "Scheduled" | "In Progress" | "Completed"
}

const initialLogs: ServiceLog[] = [
  { id: "1", logId: "SL-001", vehicle: "AB-1234 (Volvo FH16)", issueService: "Engine Tune", date: "2026-01-15", cost: "Rs. 12,500", status: "Completed" },
  { id: "2", logId: "SL-002", vehicle: "EF-9012 (Scania R450)", issueService: "Brake Replacement", date: "2026-02-01", cost: "Rs. 8,200", status: "In Progress" },
  { id: "3", logId: "SL-003", vehicle: "KL-1122 (Iveco Stralis)", issueService: "Oil Change", date: "2026-02-10", cost: "Rs. 3,500", status: "Scheduled" },
  { id: "4", logId: "SL-004", vehicle: "GH-3456 (MAN TGX)", issueService: "Tire Rotation", date: "2026-02-05", cost: "Rs. 5,800", status: "Completed" },
  { id: "5", logId: "SL-005", vehicle: "CD-5678 (Mercedes Actros)", issueService: "Transmission Check", date: "2026-01-28", cost: "Rs. 15,000", status: "Completed" },
  { id: "6", logId: "SL-006", vehicle: "OP-5566 (Volvo FMX)", issueService: "Suspension Repair", date: "2026-02-18", cost: "Rs. 9,700", status: "Scheduled" },
]

const vehicles = [
  "AB-1234 (Volvo FH16)",
  "CD-5678 (Mercedes Actros)",
  "EF-9012 (Scania R450)",
  "GH-3456 (MAN TGX)",
  "IJ-7890 (DAF XF)",
  "KL-1122 (Iveco Stralis)",
  "OP-5566 (Volvo FMX)",
]

export default function MaintenancePage() {
  const [logs, setLogs] = useState(initialLogs)
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState("")
  const [form, setForm] = useState({ vehicle: "", issueService: "", date: "", cost: "" })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newLog: ServiceLog = {
      id: String(logs.length + 1),
      logId: `SL-${String(logs.length + 1).padStart(3, "0")}`,
      vehicle: form.vehicle,
      issueService: form.issueService,
      date: form.date,
      cost: form.cost,
      status: "Scheduled",
    }
    setLogs([...logs, newLog])
    setForm({ vehicle: "", issueService: "", date: "", cost: "" })
    setShowForm(false)
  }

  const filtered = logs.filter(
    (l) =>
      l.vehicle.toLowerCase().includes(search.toLowerCase()) ||
      l.issueService.toLowerCase().includes(search.toLowerCase())
  )

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-success/10 text-success"
      case "In Progress":
        return "bg-primary/10 text-primary"
      case "Scheduled":
        return "bg-warning/10 text-warning-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Maintenance & Service Logs"
        description="Keep your vehicles healthy by tracking every service and repair"
        actions={
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 h-9 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Create New Service
          </button>
        }
      />

      {/* Info Banner */}
      <div className="rounded-xl border border-warning/30 bg-warning/5 p-4">
        <p className="text-sm text-warning-foreground">
          <strong>Auto-lock:</strong> When a vehicle is added to a maintenance log, it is automatically marked as
          {" \""}In Shop{"\""} and the Dispatcher cannot use it for a new trip until the service is completed.
        </p>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4" onClick={() => setShowForm(false)}>
          <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-lg" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-card-foreground">New Service Entry</h2>
              <button onClick={() => setShowForm(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Vehicle</label>
                <select
                  required
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={form.vehicle}
                  onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                >
                  <option value="">Select vehicle...</option>
                  {vehicles.map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Issue / Service Type</label>
                <input
                  required
                  type="text"
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={form.issueService}
                  onChange={(e) => setForm({ ...form, issueService: e.target.value })}
                  placeholder="e.g. Oil Change, Brake Repair"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Date</label>
                <input
                  required
                  type="date"
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Estimated Cost</label>
                <input
                  type="text"
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={form.cost}
                  onChange={(e) => setForm({ ...form, cost: e.target.value })}
                  placeholder="e.g. Rs. 5,000"
                />
              </div>
              <div className="flex justify-end gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="h-9 rounded-lg border border-border bg-card px-4 text-sm font-medium text-card-foreground hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-9 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Service Logs Table */}
      <div className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-base font-semibold text-card-foreground">Service Records</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search logs..."
              className="h-9 w-[220px] rounded-lg border border-input bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Log ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Vehicle</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Issue/Service</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Date</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Cost</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((l) => (
                <tr key={l.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                  <td className="px-4 py-3 text-sm font-mono text-muted-foreground">{l.logId}</td>
                  <td className="px-4 py-3 text-sm font-medium text-card-foreground">{l.vehicle}</td>
                  <td className="px-4 py-3 text-sm text-card-foreground">{l.issueService}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{l.date}</td>
                  <td className="px-4 py-3 text-sm font-medium text-card-foreground">{l.cost}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(l.status)}`}>
                      {l.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

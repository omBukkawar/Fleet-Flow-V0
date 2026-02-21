"use client"

import { useState } from "react"
import { Plus, X, Search } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { StatusBadge } from "@/components/status-badge"

interface Trip {
  id: string
  fleetType: string
  origin: string
  destination: string
  driver: string
  vehicle: string
  cargoWeight: string
  status: "pending" | "in-progress" | "completed" | "cancelled"
  estimatedFuel: string
}

const initialTrips: Trip[] = [
  { id: "T-001", fleetType: "Truck", origin: "Warehouse A, Manila", destination: "Port, Cebu", driver: "John Miller", vehicle: "AB-1234", cargoWeight: "12,000 kg", status: "in-progress", estimatedFuel: "Rs. 8,500" },
  { id: "T-002", fleetType: "Truck", origin: "Factory B, Makati", destination: "Depot, Davao", driver: "Sarah Chen", vehicle: "CD-5678", cargoWeight: "18,000 kg", status: "completed", estimatedFuel: "Rs. 15,200" },
  { id: "T-003", fleetType: "Van", origin: "Hub C, Quezon City", destination: "Store, Batangas", driver: "David Park", vehicle: "GH-3456", cargoWeight: "5,000 kg", status: "pending", estimatedFuel: "Rs. 3,200" },
  { id: "T-004", fleetType: "Truck", origin: "Warehouse A, Manila", destination: "Market, Iloilo", driver: "Lisa Wang", vehicle: "IJ-7890", cargoWeight: "8,500 kg", status: "in-progress", estimatedFuel: "Rs. 11,000" },
  { id: "T-005", fleetType: "Truck", origin: "Depot, Davao", destination: "Warehouse A, Manila", driver: "Mike Ross", vehicle: "MN-3344", cargoWeight: "20,000 kg", status: "cancelled", estimatedFuel: "Rs. 18,400" },
]

const availableVehicles = ["AB-1234", "CD-5678", "GH-3456", "IJ-7890", "KL-1122", "MN-3344"]
const availableDrivers = ["John Miller", "Sarah Chen", "David Park", "Lisa Wang", "Mike Ross"]

export default function TripDispatcherPage() {
  const [trips, setTrips] = useState(initialTrips)
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("All")
  const [form, setForm] = useState({
    vehicle: "",
    driver: "",
    cargoWeight: "",
    origin: "",
    destination: "",
    estimatedFuel: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const cargoNum = parseFloat(form.cargoWeight.replace(/,/g, ""))
    if (cargoNum > 24000) {
      alert("Cargo weight exceeds the maximum capacity of 24,000 kg. Too heavy!")
      return
    }
    const newTrip: Trip = {
      id: `T-${String(trips.length + 1).padStart(3, "0")}`,
      fleetType: "Truck",
      origin: form.origin,
      destination: form.destination,
      driver: form.driver,
      vehicle: form.vehicle,
      cargoWeight: `${form.cargoWeight} kg`,
      status: "pending",
      estimatedFuel: form.estimatedFuel || "Rs. 0",
    }
    setTrips([...trips, newTrip])
    setForm({ vehicle: "", driver: "", cargoWeight: "", origin: "", destination: "", estimatedFuel: "" })
    setShowForm(false)
  }

  const filtered = trips.filter((t) => {
    const matchSearch =
      t.origin.toLowerCase().includes(search.toLowerCase()) ||
      t.destination.toLowerCase().includes(search.toLowerCase()) ||
      t.driver.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === "All" || t.status === statusFilter
    return matchSearch && matchStatus
  })

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Trip Dispatcher"
        description="Set up deliveries and track cargo from one place to another"
        actions={
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 h-9 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-4 w-4" />
            New Trip
          </button>
        }
      />

      {/* New Trip Form */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4" onClick={() => setShowForm(false)}>
          <div className="w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-lg" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-card-foreground">New Trip Plan</h2>
              <button onClick={() => setShowForm(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Select Vehicle</label>
                <select
                  required
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={form.vehicle}
                  onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                >
                  <option value="">Choose a vehicle...</option>
                  {availableVehicles.map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Cargo Weight (kg)</label>
                <input
                  required
                  type="text"
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={form.cargoWeight}
                  onChange={(e) => setForm({ ...form, cargoWeight: e.target.value })}
                  placeholder="e.g. 12000"
                />
                <span className="text-xs text-muted-foreground">Max 24,000 kg per vehicle</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Select Driver</label>
                <select
                  required
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={form.driver}
                  onChange={(e) => setForm({ ...form, driver: e.target.value })}
                >
                  <option value="">Choose a driver...</option>
                  {availableDrivers.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Origin Address</label>
                <input
                  required
                  type="text"
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={form.origin}
                  onChange={(e) => setForm({ ...form, origin: e.target.value })}
                  placeholder="e.g. Warehouse A, Manila"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Destination</label>
                <input
                  required
                  type="text"
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={form.destination}
                  onChange={(e) => setForm({ ...form, destination: e.target.value })}
                  placeholder="e.g. Port, Cebu"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Estimated Fuel Cost</label>
                <input
                  type="text"
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={form.estimatedFuel}
                  onChange={(e) => setForm({ ...form, estimatedFuel: e.target.value })}
                  placeholder="e.g. Rs. 8,500"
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
                  Confirm & Dispatch Trip
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Trip Progress Legend */}
      <div className="rounded-xl border border-border bg-card p-4">
        <h3 className="text-sm font-medium text-card-foreground mb-3">Trip Progress Stages</h3>
        <div className="flex flex-wrap gap-6">
          {["Pending", "In Transit", "Delivered", "Completed"].map((stage, i) => (
            <div key={stage} className="flex items-center gap-2">
              <div className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${i === 0 ? "bg-warning/20 text-warning-foreground" : i === 3 ? "bg-success/20 text-success" : "bg-primary/15 text-primary"}`}>
                {i + 1}
              </div>
              <span className="text-sm text-muted-foreground">{stage}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Trip Table */}
      <div className="rounded-xl border border-border bg-card">
        <div className="flex flex-col gap-3 p-4 border-b border-border sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-base font-semibold text-card-foreground">All Trips</h2>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search trips..."
                className="h-9 w-[200px] rounded-lg border border-input bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by trip status"
            >
              <option value="All">All Status</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Trip ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Fleet Type</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Origin</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Destination</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Driver</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Cargo</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                  <td className="px-4 py-3 text-sm font-mono text-muted-foreground">{t.id}</td>
                  <td className="px-4 py-3 text-sm text-card-foreground">{t.fleetType}</td>
                  <td className="px-4 py-3 text-sm text-card-foreground">{t.origin}</td>
                  <td className="px-4 py-3 text-sm text-card-foreground">{t.destination}</td>
                  <td className="px-4 py-3 text-sm text-card-foreground">{t.driver}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{t.cargoWeight}</td>
                  <td className="px-4 py-3"><StatusBadge status={t.status} /></td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-sm text-muted-foreground">
                    No trips match your filters.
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

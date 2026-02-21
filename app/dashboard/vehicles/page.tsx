"use client"

import { useState } from "react"
import { Plus, X, Search, Pencil, Trash2 } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { StatusBadge } from "@/components/status-badge"

interface Vehicle {
  id: string
  licensePlate: string
  make: string
  model: string
  year: number
  type: string
  capacity: string
  odometer: number
  status: "ready" | "in-shop"
}

const initialVehicles: Vehicle[] = [
  { id: "V-001", licensePlate: "AB-1234", make: "Volvo", model: "FH16", year: 2022, type: "Truck", capacity: "24,000 kg", odometer: 84500, status: "ready" },
  { id: "V-002", licensePlate: "CD-5678", make: "Mercedes", model: "Actros", year: 2021, type: "Truck", capacity: "22,000 kg", odometer: 112300, status: "ready" },
  { id: "V-003", licensePlate: "EF-9012", make: "Scania", model: "R450", year: 2023, type: "Truck", capacity: "20,000 kg", odometer: 34100, status: "in-shop" },
  { id: "V-004", licensePlate: "GH-3456", make: "MAN", model: "TGX", year: 2020, type: "Truck", capacity: "18,000 kg", odometer: 156700, status: "ready" },
  { id: "V-005", licensePlate: "IJ-7890", make: "DAF", model: "XF", year: 2023, type: "Van", capacity: "8,000 kg", odometer: 21500, status: "ready" },
  { id: "V-006", licensePlate: "KL-1122", make: "Iveco", model: "Stralis", year: 2019, type: "Truck", capacity: "16,000 kg", odometer: 198200, status: "in-shop" },
]

const emptyForm = {
  licensePlate: "",
  make: "",
  model: "",
  year: new Date().getFullYear(),
  type: "Truck",
  capacity: "",
  odometer: 0,
}

export default function VehicleRegistryPage() {
  const [vehicles, setVehicles] = useState(initialVehicles)
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState("")
  const [form, setForm] = useState(emptyForm)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newVehicle: Vehicle = {
      id: `V-${String(vehicles.length + 1).padStart(3, "0")}`,
      ...form,
      status: "ready",
    }
    setVehicles([...vehicles, newVehicle])
    setForm(emptyForm)
    setShowForm(false)
  }

  const handleDelete = (id: string) => {
    setVehicles(vehicles.filter((v) => v.id !== id))
  }

  const filtered = vehicles.filter(
    (v) =>
      v.licensePlate.toLowerCase().includes(search.toLowerCase()) ||
      v.make.toLowerCase().includes(search.toLowerCase()) ||
      v.model.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Vehicle Registry"
        description="Add, view, and manage every vehicle your company owns"
        actions={
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 h-9 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-4 w-4" />
            New Vehicle
          </button>
        }
      />

      {/* Registration Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4" onClick={() => setShowForm(false)}>
          <div className="w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-lg" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-card-foreground">New Vehicle Registration</h2>
              <button onClick={() => setShowForm(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-foreground">License Plate</label>
                  <input
                    required
                    type="text"
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={form.licensePlate}
                    onChange={(e) => setForm({ ...form, licensePlate: e.target.value })}
                    placeholder="e.g. AB-1234"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-foreground">Make</label>
                  <input
                    required
                    type="text"
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={form.make}
                    onChange={(e) => setForm({ ...form, make: e.target.value })}
                    placeholder="e.g. Volvo"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-foreground">Model</label>
                  <input
                    required
                    type="text"
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={form.model}
                    onChange={(e) => setForm({ ...form, model: e.target.value })}
                    placeholder="e.g. FH16"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-foreground">Year</label>
                  <input
                    required
                    type="number"
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: parseInt(e.target.value) })}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-foreground">Type</label>
                  <select
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                  >
                    <option value="Truck">Truck</option>
                    <option value="Van">Van</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-foreground">Max Load Capacity</label>
                  <input
                    required
                    type="text"
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={form.capacity}
                    onChange={(e) => setForm({ ...form, capacity: e.target.value })}
                    placeholder="e.g. 24,000 kg"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Initial Odometer (km)</label>
                <input
                  required
                  type="number"
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={form.odometer}
                  onChange={(e) => setForm({ ...form, odometer: parseInt(e.target.value) })}
                  placeholder="0"
                />
              </div>
              <div className="flex justify-end gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => { setShowForm(false); setForm(emptyForm) }}
                  className="h-9 rounded-lg border border-border bg-card px-4 text-sm font-medium text-card-foreground hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-9 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Save Vehicle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Vehicle Table */}
      <div className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-base font-semibold text-card-foreground">Fleet Vehicles</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by plate, make, model..."
              className="h-9 w-[260px] rounded-lg border border-input bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Plate</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Make</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Model</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Year</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Type</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Capacity</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Odometer</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => (
                <tr key={v.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                  <td className="px-4 py-3 text-sm font-mono text-muted-foreground">{v.id}</td>
                  <td className="px-4 py-3 text-sm font-medium text-card-foreground">{v.licensePlate}</td>
                  <td className="px-4 py-3 text-sm text-card-foreground">{v.make}</td>
                  <td className="px-4 py-3 text-sm text-card-foreground">{v.model}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{v.year}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{v.type}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{v.capacity}</td>
                  <td className="px-4 py-3 text-sm font-mono text-muted-foreground">{v.odometer.toLocaleString()} km</td>
                  <td className="px-4 py-3"><StatusBadge status={v.status} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" aria-label="Edit vehicle">
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(v.id)}
                        className="p-1.5 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                        aria-label="Delete vehicle"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-border">
          <span className="text-xs text-muted-foreground">{filtered.length} vehicles</span>
        </div>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Plus, X, Search, Wallet } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { KpiCard } from "@/components/kpi-card"

interface Expense {
  id: string
  tripId: string
  driver: string
  distance: string
  fuelExpense: string
  miscExpense: string
  notes: string
}

const initialExpenses: Expense[] = [
  { id: "E-001", tripId: "T-001", driver: "John Miller", distance: "450 km", fuelExpense: "Rs. 8,500", miscExpense: "Rs. 500", notes: "Toll fees" },
  { id: "E-002", tripId: "T-002", driver: "Sarah Chen", distance: "1,200 km", fuelExpense: "Rs. 15,200", miscExpense: "Rs. 1,800", notes: "Parking + tolls" },
  { id: "E-003", tripId: "T-003", driver: "David Park", distance: "180 km", fuelExpense: "Rs. 3,200", miscExpense: "Rs. 200", notes: "Toll" },
  { id: "E-004", tripId: "T-004", driver: "Lisa Wang", distance: "680 km", fuelExpense: "Rs. 11,000", miscExpense: "Rs. 950", notes: "Overnight stay" },
]

const vehicleCosts = [
  { vehicle: "AB-1234 (Volvo FH16)", fuelCost: "Rs. 24,200", repairCost: "Rs. 12,500", totalCost: "Rs. 36,700" },
  { vehicle: "CD-5678 (Mercedes Actros)", fuelCost: "Rs. 32,100", repairCost: "Rs. 15,000", totalCost: "Rs. 47,100" },
  { vehicle: "EF-9012 (Scania R450)", fuelCost: "Rs. 18,400", repairCost: "Rs. 8,200", totalCost: "Rs. 26,600" },
  { vehicle: "GH-3456 (MAN TGX)", fuelCost: "Rs. 28,900", repairCost: "Rs. 5,800", totalCost: "Rs. 34,700" },
]

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState(initialExpenses)
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState("")
  const [activeTab, setActiveTab] = useState<"expenses" | "vehicle-costs">("expenses")
  const [form, setForm] = useState({
    tripId: "",
    driver: "",
    distance: "",
    fuelExpense: "",
    miscExpense: "",
    notes: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newExpense: Expense = {
      id: `E-${String(expenses.length + 1).padStart(3, "0")}`,
      ...form,
    }
    setExpenses([...expenses, newExpense])
    setForm({ tripId: "", driver: "", distance: "", fuelExpense: "", miscExpense: "", notes: "" })
    setShowForm(false)
  }

  const filtered = expenses.filter(
    (e) =>
      e.tripId.toLowerCase().includes(search.toLowerCase()) ||
      e.driver.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Expense & Fuel Logging"
        description="Track every rupee spent to keep your vehicles running"
        actions={
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 h-9 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Expense
          </button>
        }
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KpiCard title="Total Fuel Cost" value="Rs. 37,900" icon={Wallet} subtitle="Across all trips" />
        <KpiCard title="Total Misc Expenses" value="Rs. 3,450" icon={Wallet} subtitle="Tolls, parking, etc." />
        <KpiCard title="Total Expenses" value="Rs. 41,350" icon={Wallet} subtitle="Combined fuel + misc" trend={{ value: "+8.2%", positive: false }} />
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4" onClick={() => setShowForm(false)}>
          <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-lg" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-card-foreground">New Expense</h2>
              <button onClick={() => setShowForm(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-foreground">Trip ID</label>
                  <input
                    required
                    type="text"
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={form.tripId}
                    onChange={(e) => setForm({ ...form, tripId: e.target.value })}
                    placeholder="e.g. T-001"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-foreground">Driver</label>
                  <input
                    required
                    type="text"
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={form.driver}
                    onChange={(e) => setForm({ ...form, driver: e.target.value })}
                    placeholder="Driver name"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Distance</label>
                <input
                  type="text"
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={form.distance}
                  onChange={(e) => setForm({ ...form, distance: e.target.value })}
                  placeholder="e.g. 450 km"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-foreground">Fuel Expense</label>
                  <input
                    required
                    type="text"
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={form.fuelExpense}
                    onChange={(e) => setForm({ ...form, fuelExpense: e.target.value })}
                    placeholder="Rs. 0"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-foreground">Misc Expense</label>
                  <input
                    type="text"
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={form.miscExpense}
                    onChange={(e) => setForm({ ...form, miscExpense: e.target.value })}
                    placeholder="Rs. 0"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Notes</label>
                <input
                  type="text"
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Additional notes"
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

      {/* Tabs */}
      <div className="rounded-xl border border-border bg-card">
        <div className="flex border-b border-border">
          <button
            onClick={() => setActiveTab("expenses")}
            className={`px-5 py-3 text-sm font-medium transition-colors border-b-2 ${activeTab === "expenses" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
          >
            Trip Expenses
          </button>
          <button
            onClick={() => setActiveTab("vehicle-costs")}
            className={`px-5 py-3 text-sm font-medium transition-colors border-b-2 ${activeTab === "vehicle-costs" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
          >
            Cost per Vehicle
          </button>
        </div>

        {activeTab === "expenses" && (
          <>
            <div className="flex items-center justify-between p-4 border-b border-border">
              <span className="text-xs text-muted-foreground">{filtered.length} records</span>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="h-9 w-[200px] rounded-lg border border-input bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Trip ID</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Driver</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Distance</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Fuel Expense</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Misc Expense</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((e) => (
                    <tr key={e.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3 text-sm font-mono text-muted-foreground">{e.tripId}</td>
                      <td className="px-4 py-3 text-sm font-medium text-card-foreground">{e.driver}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{e.distance}</td>
                      <td className="px-4 py-3 text-sm font-medium text-card-foreground">{e.fuelExpense}</td>
                      <td className="px-4 py-3 text-sm text-card-foreground">{e.miscExpense}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{e.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === "vehicle-costs" && (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Vehicle</th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Fuel Cost</th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Repair Cost</th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Total Cost</th>
                </tr>
              </thead>
              <tbody>
                {vehicleCosts.map((vc) => (
                  <tr key={vc.vehicle} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-card-foreground">{vc.vehicle}</td>
                    <td className="px-4 py-3 text-sm text-card-foreground">{vc.fuelCost}</td>
                    <td className="px-4 py-3 text-sm text-card-foreground">{vc.repairCost}</td>
                    <td className="px-4 py-3 text-sm font-bold text-card-foreground">{vc.totalCost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

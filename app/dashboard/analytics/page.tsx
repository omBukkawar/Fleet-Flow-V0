"use client"

import { TrendingUp, DollarSign, Gauge, Download } from "lucide-react"
import { KpiCard } from "@/components/kpi-card"
import { PageHeader } from "@/components/page-header"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts"

const fuelEfficiencyData = [
  { month: "Sep", efficiency: 6.2 },
  { month: "Oct", efficiency: 6.5 },
  { month: "Nov", efficiency: 6.1 },
  { month: "Dec", efficiency: 5.8 },
  { month: "Jan", efficiency: 6.4 },
  { month: "Feb", efficiency: 6.7 },
]

const costliestVehicles = [
  { vehicle: "CD-5678", cost: 47100 },
  { vehicle: "AB-1234", cost: 36700 },
  { vehicle: "GH-3456", cost: 34700 },
  { vehicle: "EF-9012", cost: 26600 },
  { vehicle: "IJ-7890", cost: 18200 },
]

const financialSummary = [
  { month: "Jan", revenue: "Rs. 1,75,000", fuelCost: "Rs. 84,000", maintenance: "Rs. 31,000", netProfit: "Rs. 60,000" },
  { month: "Feb", revenue: "Rs. 1,92,000", fuelCost: "Rs. 91,000", maintenance: "Rs. 24,000", netProfit: "Rs. 77,000" },
]

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Analytics & Reports"
        description="The big picture view of your fleet with actionable insights"
        actions={
          <button className="inline-flex items-center gap-2 h-9 rounded-lg border border-border bg-card px-4 text-sm font-medium text-card-foreground hover:bg-secondary transition-colors">
            <Download className="h-4 w-4" />
            Export Report
          </button>
        }
      />

      {/* Top KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KpiCard
          title="Total Fuel Cost"
          value="Rs. 2.6 L"
          icon={DollarSign}
          subtitle="Last 6 months"
          trend={{ value: "+12.3%", positive: false }}
        />
        <KpiCard
          title="Fleet ROI"
          value="+13.8%"
          icon={TrendingUp}
          subtitle="Return on fleet investment"
          trend={{ value: "+2.1%", positive: true }}
        />
        <KpiCard
          title="Utilization Rate"
          value="87%"
          icon={Gauge}
          subtitle="Average fleet utilization"
          trend={{ value: "+5%", positive: true }}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Fuel Efficiency Trend */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-card-foreground mb-1">Fuel Efficiency Trend (km/L)</h3>
          <p className="text-xs text-muted-foreground mb-4">Average fuel efficiency across the fleet over time</p>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={fuelEfficiencyData}>
                <defs>
                  <linearGradient id="colorEfficiency" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.55 0.18 250)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="oklch(0.55 0.18 250)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.90 0.01 250)" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12, fill: "oklch(0.50 0.02 250)" }}
                  axisLine={{ stroke: "oklch(0.90 0.01 250)" }}
                  tickLine={false}
                />
                <YAxis
                  domain={[5, 7.5]}
                  tick={{ fontSize: 12, fill: "oklch(0.50 0.02 250)" }}
                  axisLine={{ stroke: "oklch(0.90 0.01 250)" }}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(1 0 0)",
                    border: "1px solid oklch(0.90 0.01 250)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="efficiency"
                  stroke="oklch(0.55 0.18 250)"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorEfficiency)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top 5 Costliest Vehicles */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-card-foreground mb-1">Top 5 Costliest Vehicles</h3>
          <p className="text-xs text-muted-foreground mb-4">Vehicles with highest total operating costs</p>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={costliestVehicles} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.90 0.01 250)" />
                <XAxis
                  type="number"
                  tick={{ fontSize: 12, fill: "oklch(0.50 0.02 250)" }}
                  axisLine={{ stroke: "oklch(0.90 0.01 250)" }}
                  tickLine={false}
                  tickFormatter={(v) => `Rs. ${(v / 1000).toFixed(0)}K`}
                />
                <YAxis
                  type="category"
                  dataKey="vehicle"
                  tick={{ fontSize: 12, fill: "oklch(0.50 0.02 250)" }}
                  axisLine={{ stroke: "oklch(0.90 0.01 250)" }}
                  tickLine={false}
                  width={70}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(1 0 0)",
                    border: "1px solid oklch(0.90 0.01 250)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  formatter={(value: number) => [`Rs. ${value.toLocaleString()}`, "Total Cost"]}
                />
                <Bar dataKey="cost" fill="oklch(0.65 0.19 165)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Dead Stock Alert */}
      <div className="rounded-xl border border-warning/30 bg-warning/5 p-4">
        <h3 className="text-sm font-semibold text-warning-foreground mb-2">Dead Stock Alert</h3>
        <p className="text-sm text-foreground">
          <strong>OP-5566 (Volvo FMX)</strong> has been idle for 45+ days. Consider selling or reassigning this vehicle to reduce costs.
        </p>
      </div>

      {/* Financial Summary Table */}
      <div className="rounded-xl border border-border bg-card">
        <div className="p-4 border-b border-border">
          <h3 className="text-base font-semibold text-card-foreground">Financial Summary of Months</h3>
          <p className="text-xs text-muted-foreground mt-1">Monthly breakdown of revenue, costs, and profit</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Month</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Revenue</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Fuel Cost</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Maintenance</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Net Profit</th>
              </tr>
            </thead>
            <tbody>
              {financialSummary.map((row) => (
                <tr key={row.month} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-card-foreground">{row.month}</td>
                  <td className="px-4 py-3 text-sm text-card-foreground">{row.revenue}</td>
                  <td className="px-4 py-3 text-sm text-card-foreground">{row.fuelCost}</td>
                  <td className="px-4 py-3 text-sm text-card-foreground">{row.maintenance}</td>
                  <td className="px-4 py-3 text-sm font-bold text-success">{row.netProfit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

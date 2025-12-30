"use client"

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  Area,
  Tooltip,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer } from "@/components/ui/chart"
import { TrendingUp, Zap } from "lucide-react"

const distributionData = [
  { time: "00:00", distributed: 1200, consumed: 1100, efficiency: 92 },
  { time: "04:00", distributed: 800, consumed: 700, efficiency: 88 },
  { time: "08:00", distributed: 3200, consumed: 2900, efficiency: 91 },
  { time: "12:00", distributed: 4500, consumed: 4200, efficiency: 93 },
  { time: "16:00", distributed: 5200, consumed: 4800, efficiency: 92 },
  { time: "20:00", distributed: 4800, consumed: 4400, efficiency: 92 },
  { time: "24:00", distributed: 2100, consumed: 1900, efficiency: 90 },
]

const householdComparison = [
  { household: "HH001", consumption: 245, status: "normal" },
  { household: "HH002", consumption: 312, status: "high" },
  { household: "HH003", consumption: 198, status: "normal" },
  { household: "HH004", consumption: 267, status: "normal" },
  { household: "HH005", consumption: 421, status: "high" },
  { household: "HH006", consumption: 289, status: "normal" },
  { household: "HH007", consumption: 156, status: "low" },
  { household: "HH008", consumption: 334, status: "high" },
]

const waterQualityData = [
  { region: "North", pH: 7.2, turbidity: 0.8, chlorine: 0.5, temperature: 22 },
  { region: "South", pH: 7.1, turbidity: 1.2, chlorine: 0.6, temperature: 23 },
  { region: "East", pH: 7.3, turbidity: 0.6, chlorine: 0.4, temperature: 21 },
  { region: "West", pH: 7.0, turbidity: 1.5, chlorine: 0.7, temperature: 24 },
  { region: "Central", pH: 7.2, turbidity: 0.9, chlorine: 0.5, temperature: 22 },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
        <p className="text-sm font-semibold text-foreground">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }} className="text-sm">
            {entry.name}: {entry.value.toLocaleString()}
            {entry.name.includes("Efficiency")
              ? "%"
              : entry.name === "pH"
                ? ""
                : entry.name === "Temperature"
                  ? "°C"
                  : "mg/L"}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function DistributionPage() {
  const totalDistributed = distributionData.reduce((sum, d) => sum + d.distributed, 0)
  const totalConsumed = distributionData.reduce((sum, d) => sum + d.consumed, 0)
  const efficiency = ((totalConsumed / totalDistributed) * 100).toFixed(1)
  const avgEfficiency = (distributionData.reduce((sum, d) => sum + d.efficiency, 0) / distributionData.length).toFixed(
    1,
  )

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Water Distribution & Consumption</h1>
        <p className="text-muted-foreground mt-1">Monitor real-time water distribution and consumption patterns</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Zap className="h-4 w-4 text-blue-500" />
              Total Distributed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{totalDistributed.toLocaleString()}L</div>
            <p className="text-xs text-muted-foreground mt-1">Today's total volume</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-500" />
              Total Consumed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{totalConsumed.toLocaleString()}L</div>
            <p className="text-xs text-muted-foreground mt-1">Today's consumption</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">System Efficiency</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600">{avgEfficiency}%</div>
            <p className="text-xs text-muted-foreground mt-1">Average efficiency</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Hourly Distribution & Consumption</CardTitle>
            <CardDescription>Water flow patterns throughout the day with efficiency tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                distributed: {
                  label: "Distributed",
                  color: "#3b82f6",
                },
                consumed: {
                  label: "Consumed",
                  color: "#10b981",
                },
              }}
              className="h-80"
            >
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={distributionData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorDist" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorCons" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="time" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" label={{ value: "Liters", angle: -90, position: "insideLeft" }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ paddingTop: "20px" }} />
                  <Area
                    type="monotone"
                    dataKey="distributed"
                    stroke="#3b82f6"
                    fillOpacity={1}
                    fill="url(#colorDist)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="consumed"
                    stroke="#10b981"
                    fillOpacity={1}
                    fill="url(#colorCons)"
                    strokeWidth={2}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Consumption by Household</CardTitle>
            <CardDescription>Daily consumption comparison across all households (in Liters)</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                consumption: {
                  label: "Consumption (L)",
                  color: "#8b5cf6",
                },
              }}
              className="h-80"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={householdComparison} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="household" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" label={{ value: "Liters", angle: -90, position: "insideLeft" }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="consumption" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Efficiency Analysis</CardTitle>
          <CardDescription>Hourly efficiency breakdown showing system performance</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              efficiency: {
                label: "Efficiency %",
                color: "#06b6d4",
              },
            }}
            className="h-64"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={distributionData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="time" stroke="#6b7280" />
                <YAxis
                  stroke="#6b7280"
                  domain={[80, 100]}
                  label={{ value: "Efficiency %", angle: -90, position: "insideLeft" }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ paddingTop: "20px" }} />
                <Line
                  type="monotone"
                  dataKey="efficiency"
                  stroke="#06b6d4"
                  strokeWidth={3}
                  dot={{ fill: "#06b6d4", r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Water Quality Monitoring</CardTitle>
          <CardDescription>
            Real-time water quality metrics across regions (pH, Turbidity, Chlorine, Temperature)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              pH: {
                label: "pH Level",
                color: "#f59e0b",
              },
              turbidity: {
                label: "Turbidity (NTU)",
                color: "#ef4444",
              },
              chlorine: {
                label: "Chlorine (mg/L)",
                color: "#10b981",
              },
              temperature: {
                label: "Temperature (°C)",
                color: "#3b82f6",
              },
            }}
            className="h-80"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={waterQualityData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="region" stroke="#6b7280" />
                <YAxis stroke="#6b7280" label={{ value: "Value", angle: -90, position: "insideLeft" }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ paddingTop: "20px" }} />
                <Line type="monotone" dataKey="pH" stroke="#f59e0b" strokeWidth={2} dot={{ fill: "#f59e0b", r: 4 }} />
                <Line
                  type="monotone"
                  dataKey="turbidity"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ fill: "#ef4444", r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="chlorine"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ fill: "#10b981", r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="temperature"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}

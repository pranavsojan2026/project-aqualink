"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ComposedChart,
  Area,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer } from "@/components/ui/chart"
import { AlertCircle, Droplet, Users, TrendingUp, AlertTriangle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

// Dummy data
const dailyDistribution = [
  { day: "Mon", distributed: 4200, consumed: 3800, efficiency: 90 },
  { day: "Tue", distributed: 4500, consumed: 4100, efficiency: 91 },
  { day: "Wed", distributed: 4100, consumed: 3900, efficiency: 95 },
  { day: "Thu", distributed: 4800, consumed: 4400, efficiency: 92 },
  { day: "Fri", distributed: 5200, consumed: 4800, efficiency: 92 },
  { day: "Sat", distributed: 4900, consumed: 4500, efficiency: 92 },
  { day: "Sun", distributed: 4600, consumed: 4200, efficiency: 91 },
]

const leakTrend = [
  { week: "Week 1", leaks: 12, severity: "medium" },
  { week: "Week 2", leaks: 15, severity: "high" },
  { week: "Week 3", leaks: 8, severity: "low" },
  { week: "Week 4", leaks: 10, severity: "medium" },
  { week: "Week 5", leaks: 14, severity: "high" },
  { week: "Week 6", leaks: 9, severity: "low" },
]

const complaintStatus = [
  { name: "Pending", value: 24, color: "#f59e0b" },
  { name: "Resolved", value: 156, color: "#10b981" },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
        <p className="text-sm font-semibold text-foreground">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }} className="text-sm">
            {entry.name}: {entry.value.toLocaleString()}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function DashboardPage() {
  const activeLeaks = 5

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="text-muted-foreground mt-1">Welcome back! Here's your water management system status.</p>
      </div>

      {/* Alert Banner */}
      {activeLeaks > 0 && (
        <Alert className="border-destructive bg-destructive/10">
          <AlertCircle className="h-4 w-4 text-destructive" />
          <AlertDescription className="text-destructive">
            <strong>{activeLeaks} active leak alerts detected!</strong> Immediate action may be required.
          </AlertDescription>
        </Alert>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,847</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Water Distributed</CardTitle>
            <Droplet className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">32.4K L</div>
            <p className="text-xs text-muted-foreground">Today's total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Consumption</CardTitle>
            <TrendingUp className="h-4 w-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">29.8K L</div>
            <p className="text-xs text-muted-foreground">92% of distributed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Leaks</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{activeLeaks}</div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Daily Water Distribution & Consumption</CardTitle>
            <CardDescription>Weekly comparison of distributed vs consumed water (in Liters)</CardDescription>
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
                <ComposedChart data={dailyDistribution} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorDistributed" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorConsumed" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" label={{ value: "Liters", angle: -90, position: "insideLeft" }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ paddingTop: "20px" }} />
                  <Area
                    type="monotone"
                    dataKey="distributed"
                    stroke="#3b82f6"
                    fillOpacity={1}
                    fill="url(#colorDistributed)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="consumed"
                    stroke="#10b981"
                    fillOpacity={1}
                    fill="url(#colorConsumed)"
                    strokeWidth={2}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Leak Detection Trend</CardTitle>
            <CardDescription>Number of detected leaks over the past 6 weeks with severity indicators</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                leaks: {
                  label: "Detected Leaks",
                  color: "#ef4444",
                },
              }}
              className="h-80"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={leakTrend} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="week" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" label={{ value: "Number of Leaks", angle: -90, position: "insideLeft" }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ paddingTop: "20px" }} />
                  <Bar dataKey="leaks" fill="#ef4444" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Complaints Status</CardTitle>
            <CardDescription>Pending vs Resolved complaints breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                pending: { label: "Pending", color: "#f59e0b" },
                resolved: { label: "Resolved", color: "#10b981" },
              }}
              className="h-64"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={complaintStatus}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value, percent }) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {complaintStatus.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value} complaints`} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>System Health</CardTitle>
            <CardDescription>Current system metrics and status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Water Quality Status</span>
              <span className="text-sm font-semibold text-green-600">Good</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">System Uptime</span>
              <span className="text-sm font-semibold">99.8%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Average Pressure</span>
              <span className="text-sm font-semibold">2.8 bar</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Network Devices</span>
              <span className="text-sm font-semibold">2,847 active</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Last System Check</span>
              <span className="text-sm font-semibold">2 hours ago</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

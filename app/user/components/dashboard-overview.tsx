"use client"

import { useEffect, useState } from "react"
import { Droplet, Waves, AlertCircle, TrendingUp, Activity, Zap } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend, Area, AreaChart } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { supabase } from "@/lib/supabaseClient"

const dailyUsageData = [
  { day: "Mon", usage: 45, avg: 50 },
  { day: "Tue", usage: 52, avg: 50 },
  { day: "Wed", usage: 48, avg: 50 },
  { day: "Thu", usage: 61, avg: 50 },
  { day: "Fri", usage: 55, avg: 50 },
  { day: "Sat", usage: 67, avg: 50 },
  { day: "Sun", usage: 58, avg: 50 },
]

const qualityData = [
  { time: "12 AM", turbidity: 0.8 },
  { time: "4 AM", turbidity: 0.7 },
  { time: "8 AM", turbidity: 0.9 },
  { time: "12 PM", turbidity: 1.2 },
  { time: "4 PM", turbidity: 0.95 },
  { time: "8 PM", turbidity: 0.85 },
  { time: "11 PM", turbidity: 0.75 },
]

const CustomUsageTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="bg-white p-3 border border-blue-200 rounded-lg shadow-lg">
        <p className="text-sm font-semibold text-foreground">{data.day}</p>
        <p className="text-sm text-blue-600">Usage: {data.usage}L</p>
        <p className="text-sm text-gray-500">Average: {data.avg}L</p>
      </div>
    )
  }
  return null
}

export default function DashboardOverview() {
  const [userName, setUserName] = useState("User")

  useEffect(() => {
    const fetchUserProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (user) {
        const { data } = await supabase
          .from('users')
          .select('full_name')
          .eq('id', user.id)
          .single()

        if (data?.full_name) {
          setUserName(data.full_name)
        }
      }
    }

    fetchUserProfile()
  }, [])

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="p-8 space-y-8 bg-gradient-to-br from-background to-slate-50">
      {/* Welcome Section */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-foreground">Welcome back, {userName}!</h1>
        <p className="text-muted-foreground text-lg">{currentDate}</p>
      </div>

      {/* Metrics Cards - Enhanced */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Droplet className="w-4 h-4 text-blue-500" />
              Today's Consumption
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-3xl font-bold text-foreground">245</p>
                <p className="text-xs text-muted-foreground mt-1">Liters</p>
              </div>
              <Droplet className="w-8 h-8 text-blue-500 opacity-20" />
            </div>
            <p className="text-xs text-green-600 mt-3 font-medium">↓ 12% from yesterday</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-cyan-500 hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-500" />
              Weekly Average
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-3xl font-bold text-foreground">1,847</p>
                <p className="text-xs text-muted-foreground mt-1">Liters</p>
              </div>
              <Activity className="w-8 h-8 text-cyan-500 opacity-20" />
            </div>
            <p className="text-xs text-muted-foreground mt-3">Last 7 days</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Waves className="w-4 h-4 text-green-500" />
              Water Quality
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-3xl font-bold text-green-600">Good</p>
                <p className="text-xs text-muted-foreground mt-1">Status</p>
              </div>
              <Waves className="w-8 h-8 text-green-500 opacity-20" />
            </div>
            <p className="text-xs text-green-600 mt-3 font-medium">✓ All parameters normal</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-emerald-500 hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-emerald-500" />
              Leak Detection
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-3xl font-bold text-emerald-600">Normal</p>
                <p className="text-xs text-muted-foreground mt-1">Status</p>
              </div>
              <Zap className="w-8 h-8 text-emerald-500 opacity-20" />
            </div>
            <p className="text-xs text-emerald-600 mt-3 font-medium">✓ No anomalies detected</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Charts Section - Enhanced Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Water Usage Chart */}
        <Card className="lg:col-span-1 shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="pb-4 border-b">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg">Daily Water Usage Trend</CardTitle>
                <CardDescription>Last 7 days consumption pattern</CardDescription>
              </div>
              <Droplet className="w-5 h-5 text-blue-500 opacity-40" />
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <ChartContainer
              config={{
                usage: {
                  label: "Usage (L)",
                  color: "hsl(210, 100%, 50%)",
                },
                avg: {
                  label: "Average (L)",
                  color: "hsl(210, 100%, 80%)",
                },
              }}
              className="h-96 w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dailyUsageData} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
                  <defs>
                    <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(210, 100%, 50%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(210, 100%, 50%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 90%)" />
                  <XAxis dataKey="day" stroke="hsl(0, 0%, 60%)" />
                  <YAxis stroke="hsl(0, 0%, 60%)" />
                  <ChartTooltip content={<CustomUsageTooltip />} />
                  <Legend wrapperStyle={{ paddingTop: "20px" }} />
                  <Area
                    type="monotone"
                    dataKey="usage"
                    stroke="hsl(210, 100%, 50%)"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorUsage)"
                    dot={{ fill: "hsl(210, 100%, 50%)", r: 5 }}
                    activeDot={{ r: 7 }}
                    name="Your Usage (L)"
                  />
                  <Line
                    type="monotone"
                    dataKey="avg"
                    stroke="hsl(210, 100%, 80%)"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                    name="Average (L)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="mt-6 grid grid-cols-3 gap-4 pt-4 border-t">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">67L</p>
                <p className="text-xs text-muted-foreground">Peak Day</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-cyan-600">55L</p>
                <p className="text-xs text-muted-foreground">Average</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">+22%</p>
                <p className="text-xs text-muted-foreground">vs Avg</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Water Quality Chart */}
        <Card className="lg:col-span-1 shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="pb-4 border-b">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg">Water Quality (Turbidity)</CardTitle>
                <CardDescription>Turbidity levels throughout the day</CardDescription>
              </div>
              <Waves className="w-5 h-5 text-green-500 opacity-40" />
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <ChartContainer
              config={{
                turbidity: {
                  label: "Turbidity (NTU)",
                  color: "hsl(120, 100%, 50%)",
                },
              }}
              className="h-96 w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={qualityData} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
                  <defs>
                    <linearGradient id="colorTurbidity" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(120, 100%, 50%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(120, 100%, 50%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 90%)" />
                  <XAxis dataKey="time" stroke="hsl(0, 0%, 60%)" />
                  <YAxis stroke="hsl(0, 0%, 60%)" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="turbidity"
                    stroke="hsl(120, 100%, 50%)"
                    strokeWidth={3}
                    dot={{ fill: "hsl(120, 100%, 50%)", r: 5 }}
                    activeDot={{ r: 7 }}
                    name="Turbidity (NTU)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="mt-6 grid grid-cols-3 gap-4 pt-4 border-t">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">0.75</p>
                <p className="text-xs text-muted-foreground">Current</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">Good</p>
                <p className="text-xs text-muted-foreground">Status</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">✓</p>
                <p className="text-xs text-muted-foreground">Safe</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-blue-900">Monthly Projection</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-blue-600">7,200 L</p>
            <p className="text-xs text-blue-700 mt-2">Based on current usage pattern</p>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-green-900">Efficiency Score</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">8.5/10</p>
            <p className="text-xs text-green-700 mt-2">Above average efficiency</p>
          </CardContent>
        </Card>

        <Card className="bg-cyan-50 border-cyan-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-cyan-900">Savings Potential</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-cyan-600">$45/month</p>
            <p className="text-xs text-cyan-700 mt-2">If usage reduced by 15%</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
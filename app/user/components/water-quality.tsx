"use client"

import { useState } from "react"
import { CheckCircle, AlertCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell, Tooltip } from "recharts"
import { ChartContainer } from "@/components/ui/chart"

const dailyTurbidityData = [
  { day: "Mon", turbidity: 0.8, status: "good" },
  { day: "Tue", turbidity: 0.7, status: "good" },
  { day: "Wed", turbidity: 0.9, status: "good" },
  { day: "Thu", turbidity: 1.2, status: "moderate" },
  { day: "Fri", turbidity: 3.5, status: "moderate" },
  { day: "Sat", turbidity: 2.1, status: "moderate" },
  { day: "Sun", turbidity: 0.85, status: "good" },
]

const weeklyTurbidityData = [
  { week: "Week 1", turbidity: 0.8, status: "good" },
  { week: "Week 2", turbidity: 1.5, status: "moderate" },
  { week: "Week 3", turbidity: 2.3, status: "moderate" },
  { week: "Week 4", turbidity: 0.9, status: "good" },
]

const monthlyTurbidityData = [
  { month: "Jan", turbidity: 0.8, status: "good" },
  { month: "Feb", turbidity: 1.2, status: "moderate" },
  { month: "Mar", turbidity: 2.1, status: "moderate" },
  { month: "Apr", turbidity: 3.8, status: "poor" },
  { month: "May", turbidity: 1.5, status: "moderate" },
  { month: "Jun", turbidity: 0.9, status: "good" },
  { month: "Jul", turbidity: 1.1, status: "moderate" },
]

const getTurbidityColor = (turbidity: number) => {
  if (turbidity < 1) return "hsl(120, 100%, 50%)" // Green - Good
  if (turbidity < 5) return "hsl(39, 100%, 50%)" // Orange - Moderate
  return "hsl(0, 100%, 50%)" // Red - Poor
}

const getQualityStatus = (turbidity: number) => {
  if (turbidity < 1) return { status: "Good", color: "text-green-600", bg: "bg-green-50", border: "border-green-200" }
  if (turbidity < 5)
    return { status: "Moderate", color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-200" }
  return { status: "Poor", color: "text-red-600", bg: "bg-red-50", border: "border-red-200" }
}

const CustomTurbidityTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    const quality = getQualityStatus(data.turbidity)
    return (
      <div className="bg-white p-3 border border-gray-200 rounded shadow-lg">
        <p className="text-sm font-medium text-foreground">{data.day || data.week || data.month}</p>
        <p className="text-sm font-semibold">Turbidity: {data.turbidity} NTU</p>
        <p className={`text-sm font-medium ${quality.color}`}>{quality.status} Quality</p>
      </div>
    )
  }
  return null
}

export default function WaterQuality() {
  const [filterType, setFilterType] = useState("daily")

  const getChartData = () => {
    switch (filterType) {
      case "weekly":
        return weeklyTurbidityData
      case "monthly":
        return monthlyTurbidityData
      default:
        return dailyTurbidityData
    }
  }

  const chartData = getChartData()
  const currentTurbidity = chartData[chartData.length - 1].turbidity
  const qualityInfo = getQualityStatus(currentTurbidity)

  const getSuggestion = () => {
    if (currentTurbidity < 1) return "Your water quality is excellent. No action needed."
    if (currentTurbidity < 5) return "Turbidity is moderate — consider checking your water filter soon."
    return "Turbidity is high — check your water filter immediately and consider professional inspection."
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Water Quality</h1>
        <p className="text-muted-foreground mt-2">Monitor your water quality parameters and health status</p>
      </div>

      <Alert className={`${qualityInfo.bg} ${qualityInfo.border}`}>
        {currentTurbidity < 1 ? (
          <CheckCircle className={`h-4 w-4 ${qualityInfo.color}`} />
        ) : (
          <AlertCircle className={`h-4 w-4 ${qualityInfo.color}`} />
        )}
        <AlertDescription className={qualityInfo.color}>
          Your water quality is {qualityInfo.status.toLowerCase()}. Current turbidity: {currentTurbidity} NTU.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Current Water Quality</CardTitle>
          </CardHeader>
          <CardContent>
            <p className={`text-3xl font-bold ${qualityInfo.color}`}>{qualityInfo.status}</p>
            <p className="text-xs text-muted-foreground mt-2">Turbidity: {currentTurbidity} NTU</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Last Updated</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">Just now</p>
            <p className="text-xs text-muted-foreground mt-2">Real-time monitoring active</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-3">
        {["daily", "weekly", "monthly"].map((type) => (
          <Button
            key={type}
            variant={filterType === type ? "default" : "outline"}
            onClick={() => setFilterType(type)}
            className="capitalize"
          >
            {type}
          </Button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Water Quality Graph - Turbidity</CardTitle>
          <CardDescription>Turbidity levels over time (NTU - Nephelometric Turbidity Units)</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              turbidity: {
                label: "Turbidity (NTU)",
                color: "hsl(var(--chart-1))",
              },
            }}
            className="h-96"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey={filterType === "daily" ? "day" : filterType === "weekly" ? "week" : "month"} />
                <YAxis />
                <Tooltip content={<CustomTurbidityTooltip />} />
                <Bar dataKey="turbidity" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getTurbidityColor(entry.turbidity)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>

          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: "hsl(120, 100%, 50%)" }}></div>
              <span className="text-sm text-foreground">Good (&lt;1 NTU)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: "hsl(39, 100%, 50%)" }}></div>
              <span className="text-sm text-foreground">Moderate (1-5 NTU)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: "hsl(0, 100%, 50%)" }}></div>
              <span className="text-sm text-foreground">Poor (≥5 NTU)</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-blue-900">Suggestion</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-blue-800">{getSuggestion()}</p>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>Recommendations</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-foreground">Water filter status: Good</p>
              <p className="text-sm text-muted-foreground">
                Your filter is performing well. Next replacement recommended in 2 months.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-foreground">Mineral content: Balanced</p>
              <p className="text-sm text-muted-foreground">Your water has optimal mineral balance for household use.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

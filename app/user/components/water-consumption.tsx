"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer, Tooltip } from "recharts"
import { ChartContainer } from "@/components/ui/chart"

const dailyData = [
  { day: "Mon", liters: 120, average: 100, comparison: 20 },
  { day: "Tue", liters: 150, average: 100, comparison: 50 },
  { day: "Wed", liters: 130, average: 100, comparison: 30 },
  { day: "Thu", liters: 140, average: 100, comparison: 40 },
  { day: "Fri", liters: 160, average: 100, comparison: 60 },
  { day: "Sat", liters: 180, average: 100, comparison: 80 },
  { day: "Sun", liters: 170, average: 100, comparison: 70 },
]

const weeklyData = [
  { week: "Week 1", liters: 920, average: 700, comparison: 31 },
  { week: "Week 2", liters: 950, average: 700, comparison: 36 },
  { week: "Week 3", liters: 880, average: 700, comparison: 26 },
  { week: "Week 4", liters: 1020, average: 700, comparison: 46 },
]

const monthlyData = [
  { month: "Jan", liters: 5200, average: 4800, comparison: 8 },
  { month: "Feb", liters: 4900, average: 4800, comparison: 2 },
  { month: "Mar", liters: 5800, average: 4800, comparison: 21 },
  { month: "Apr", liters: 6200, average: 4800, comparison: 29 },
  { month: "May", liters: 5900, average: 4800, comparison: 23 },
  { month: "Jun", liters: 6800, average: 4800, comparison: 42 },
  { month: "Jul", liters: 7200, average: 4800, comparison: 50 },
]

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="bg-white p-3 border border-gray-200 rounded shadow-lg">
        <p className="text-sm font-medium text-foreground">{data.day || data.week || data.month}</p>
        <p className="text-sm text-blue-600">Usage: {data.liters} L</p>
        <p className="text-sm text-gray-500">Average: {data.average} L</p>
        <p className="text-sm text-orange-600">+{data.comparison}% vs avg</p>
      </div>
    )
  }
  return null
}

export default function WaterConsumption() {
  const [filterType, setFilterType] = useState("daily")

  const getChartData = () => {
    switch (filterType) {
      case "weekly":
        return weeklyData
      case "monthly":
        return monthlyData
      default:
        return dailyData
    }
  }

  const chartData = getChartData()

  const todayUsage = dailyData[dailyData.length - 1].liters
  const avgWeeklyUsage = Math.round(weeklyData.reduce((sum, w) => sum + w.liters, 0) / weeklyData.length)
  const peakDay = dailyData.reduce((max, d) => (d.liters > max.liters ? d : max))

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Water Consumption</h1>
        <p className="text-muted-foreground mt-2">
          Track your water usage patterns and compare with neighborhood average
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Today's Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">{todayUsage} L</p>
            <p className="text-xs text-muted-foreground mt-2">Latest daily reading</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Weekly Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">{avgWeeklyUsage} L</p>
            <p className="text-xs text-muted-foreground mt-2">Weekly average</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Peak Usage Day</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">{peakDay.liters} L</p>
            <p className="text-xs text-muted-foreground mt-2">{peakDay.day}</p>
          </CardContent>
        </Card>
      </div>

      {/* Filter Buttons */}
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
          <CardTitle>Water Usage Graph</CardTitle>
          <CardDescription>Your usage compared to neighborhood average</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              liters: {
                label: "Your Usage (L)",
                color: "hsl(210, 100%, 50%)",
              },
              average: {
                label: "Neighborhood Avg (L)",
                color: "hsl(210, 100%, 80%)",
              },
            }}
            className="h-96"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey={filterType === "daily" ? "day" : filterType === "weekly" ? "week" : "month"} />
                <YAxis />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="liters"
                  stroke="hsl(210, 100%, 50%)"
                  strokeWidth={3}
                  dot={{ fill: "hsl(210, 100%, 50%)", r: 5 }}
                  activeDot={{ r: 7 }}
                  name="Your Usage (L)"
                />
                <Line
                  type="monotone"
                  dataKey="average"
                  stroke="hsl(210, 100%, 80%)"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  name="Neighborhood Avg (L)"
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Current Month</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">7,200 L</p>
            <p className="text-xs text-red-600 mt-2">↑ 50% above average</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Neighborhood Average</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">4,800 L</p>
            <p className="text-xs text-muted-foreground mt-2">Monthly baseline</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Difference</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-600">+2,400 L</p>
            <p className="text-xs text-muted-foreground mt-2">Above average</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

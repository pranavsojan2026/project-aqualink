"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

const leaksData = [
  {
    id: "L001",
    location: "HH045 - Main Line",
    leakage: 45.2,
    status: "Active",
    detected: "2 hours ago",
    severity: "High",
  },
  {
    id: "L002",
    location: "HH128 - Secondary Line",
    leakage: 12.5,
    status: "Active",
    detected: "4 hours ago",
    severity: "Medium",
  },
  {
    id: "L003",
    location: "HH067 - Connection Point",
    leakage: 8.3,
    status: "Active",
    detected: "6 hours ago",
    severity: "Low",
  },
  {
    id: "L004",
    location: "HH234 - Main Line",
    leakage: 23.7,
    status: "Active",
    detected: "8 hours ago",
    severity: "High",
  },
  {
    id: "L005",
    location: "HH089 - Secondary Line",
    leakage: 5.1,
    status: "Active",
    detected: "12 hours ago",
    severity: "Low",
  },
  {
    id: "L006",
    location: "HH156 - Main Line",
    leakage: 34.8,
    status: "Resolved",
    detected: "1 day ago",
    severity: "High",
  },
  {
    id: "L007",
    location: "HH203 - Connection Point",
    leakage: 15.2,
    status: "Resolved",
    detected: "2 days ago",
    severity: "Medium",
  },
]

export default function LeaksPage() {
  const activeLeak = leaksData.filter((l) => l.status === "Active")
  const totalLeakage = activeLeak.reduce((sum, l) => sum + l.leakage, 0)

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "High":
        return "bg-red-100 text-red-800"
      case "Medium":
        return "bg-yellow-100 text-yellow-800"
      case "Low":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    return status === "Active" ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"
  }

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Leak Alerts</h1>
        <p className="text-muted-foreground mt-1">Monitor and manage detected water leaks</p>
      </div>

      {/* Alert Banner */}
      {activeLeak.length > 0 && (
        <Alert className="border-destructive bg-destructive/10">
          <AlertCircle className="h-4 w-4 text-destructive" />
          <AlertDescription className="text-destructive">
            <strong>{activeLeak.length} active leaks detected!</strong> Total leakage: {totalLeakage.toFixed(1)}L.
            Immediate action required.
          </AlertDescription>
        </Alert>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Leaks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-destructive">{activeLeak.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Requires immediate attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Leakage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalLeakage.toFixed(1)}L</div>
            <p className="text-xs text-muted-foreground mt-1">Water loss today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Resolved Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">2</div>
            <p className="text-xs text-muted-foreground mt-1">Successfully fixed</p>
          </CardContent>
        </Card>
      </div>

      {/* Leaks Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Leak Detections</CardTitle>
          <CardDescription>All detected leaks sorted by detection time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold">Leak ID</th>
                  <th className="text-left py-3 px-4 font-semibold">Location</th>
                  <th className="text-left py-3 px-4 font-semibold">Leakage (L)</th>
                  <th className="text-left py-3 px-4 font-semibold">Severity</th>
                  <th className="text-left py-3 px-4 font-semibold">Status</th>
                  <th className="text-left py-3 px-4 font-semibold">Detected</th>
                  <th className="text-left py-3 px-4 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {leaksData.map((leak) => (
                  <tr key={leak.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4 font-semibold">{leak.id}</td>
                    <td className="py-3 px-4">{leak.location}</td>
                    <td className="py-3 px-4 font-semibold">{leak.leakage}</td>
                    <td className="py-3 px-4">
                      <Badge className={getSeverityColor(leak.severity)}>{leak.severity}</Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Badge className={getStatusColor(leak.status)}>{leak.status}</Badge>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{leak.detected}</td>
                    <td className="py-3 px-4">
                      {leak.status === "Active" ? (
                        <Button variant="outline" size="sm" className="text-destructive bg-transparent">
                          Mark Resolved
                        </Button>
                      ) : (
                        <span className="text-xs text-muted-foreground">Completed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

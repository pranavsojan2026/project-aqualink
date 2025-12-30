"use client"

import { AlertTriangle, CheckCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"

const leakAlerts = [
  {
    id: 1,
    timestamp: "2024-10-20 14:32",
    severity: "high",
    volume: "2.5 L/min",
    location: "Main connection",
    cause: "Possible pipe burst",
    status: "Active",
  },
  
]

export default function LeakAlerts() {
  const hasActiveLeaks = leakAlerts.some((alert) => alert.status === "Active")

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Leak Alerts</h1>
        <p className="text-muted-foreground mt-2">Monitor anomalies detected between main and household connections</p>
      </div>

      {/* Alert Banner */}
      {hasActiveLeaks && (
        <Alert className="border-red-200 bg-red-50">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800">
            ⚠️ Active leak detected! Immediate action recommended. Check your main connection.
          </AlertDescription>
        </Alert>
      )}

      {!hasActiveLeaks && (
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">
            ✓ No active leaks detected. Your system is operating normally.
          </AlertDescription>
        </Alert>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Leaks</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-600">1</p>
            <p className="text-xs text-muted-foreground mt-2">Requires attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">This Month</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">3</p>
            <p className="text-xs text-muted-foreground mt-2">Total alerts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Estimated Loss</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-orange-600">3.5 L/min</p>
            <p className="text-xs text-muted-foreground mt-2">Current rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Alerts Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Alerts</CardTitle>
          <CardDescription>All detected anomalies and leaks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Timestamp</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Location</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Volume</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Cause</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {leakAlerts.map((alert) => (
                  <tr key={alert.id} className="border-b border-border hover:bg-muted/50">
                    <td className="py-3 px-4 text-foreground">{alert.timestamp}</td>
                    <td className="py-3 px-4 text-foreground">{alert.location}</td>
                    <td className="py-3 px-4 text-foreground font-medium">{alert.volume}</td>
                    <td className="py-3 px-4 text-foreground">{alert.cause}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          alert.status === "Active" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
                        }`}
                      >
                        {alert.status}
                      </span>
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

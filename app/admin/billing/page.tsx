"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mail } from "lucide-react"

const billingData = [
  {
    household: "HH001",
    month: "October 2024",
    consumption: 245,
    billAmount: 1225,
    status: "Paid",
    dueDate: "2024-10-31",
  },
  {
    household: "HH002",
    month: "October 2024",
    consumption: 312,
    billAmount: 1560,
    status: "Paid",
    dueDate: "2024-10-31",
  },
  {
    household: "HH003",
    month: "October 2024",
    consumption: 198,
    billAmount: 990,
    status: "Pending",
    dueDate: "2024-10-31",
  },
  {
    household: "HH004",
    month: "October 2024",
    consumption: 267,
    billAmount: 1335,
    status: "Paid",
    dueDate: "2024-10-31",
  },
  {
    household: "HH005",
    month: "October 2024",
    consumption: 421,
    billAmount: 2105,
    status: "Overdue",
    dueDate: "2024-10-15",
  },
  {
    household: "HH006",
    month: "October 2024",
    consumption: 289,
    billAmount: 1445,
    status: "Pending",
    dueDate: "2024-10-31",
  },
  {
    household: "HH007",
    month: "October 2024",
    consumption: 156,
    billAmount: 780,
    status: "Paid",
    dueDate: "2024-10-31",
  },
  {
    household: "HH008",
    month: "October 2024",
    consumption: 334,
    billAmount: 1670,
    status: "Overdue",
    dueDate: "2024-10-10",
  },
]

export default function BillingPage() {
  const totalBilled = billingData.reduce((sum, b) => sum + b.billAmount, 0)
  const totalPaid = billingData.filter((b) => b.status === "Paid").reduce((sum, b) => sum + b.billAmount, 0)
  const totalPending = billingData
    .filter((b) => b.status === "Pending" || b.status === "Overdue")
    .reduce((sum, b) => sum + b.billAmount, 0)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Paid":
        return "bg-green-100 text-green-800"
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      case "Overdue":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Billing & Payments</h1>
        <p className="text-muted-foreground mt-1">Manage water bills and payment status</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Billed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">₹{totalBilled.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">October 2024</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Paid</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">₹{totalPaid.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {((totalPaid / totalBilled) * 100).toFixed(1)}% collected
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Outstanding</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">₹{totalPending.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">Pending & Overdue</p>
          </CardContent>
        </Card>
      </div>

      {/* Billing Table */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Bills</CardTitle>
          <CardDescription>Water consumption bills and payment status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold">Household ID</th>
                  <th className="text-left py-3 px-4 font-semibold">Month</th>
                  <th className="text-left py-3 px-4 font-semibold">Consumption (L)</th>
                  <th className="text-left py-3 px-4 font-semibold">Bill Amount</th>
                  <th className="text-left py-3 px-4 font-semibold">Status</th>
                  <th className="text-left py-3 px-4 font-semibold">Due Date</th>
                  <th className="text-left py-3 px-4 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {billingData.map((bill, idx) => (
                  <tr key={idx} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4 font-semibold">{bill.household}</td>
                    <td className="py-3 px-4">{bill.month}</td>
                    <td className="py-3 px-4">{bill.consumption}</td>
                    <td className="py-3 px-4 font-semibold">₹{bill.billAmount.toFixed(2)}</td>
                    <td className="py-3 px-4">
                      <Badge className={getStatusColor(bill.status)}>{bill.status}</Badge>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{bill.dueDate}</td>
                    <td className="py-3 px-4">
                      {bill.status !== "Paid" && (
                        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                          <Mail className="h-4 w-4" />
                          Remind
                        </Button>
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

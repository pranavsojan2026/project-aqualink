"use client"

import { useState } from "react"
import { Calculator, Download, TrendingUp, Calendar } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface BillRecord {
  id: number
  period: string
  consumption: number
  amount: number
  status: "Pending" | "Paid"
  date: string
}

interface GeneratedBill {
  consumption: number
  month: string
  slab1Amount: number
  slab2Amount: number
  totalAmount: number
}

export default function PaymentBilling() {
  const [consumption, setConsumption] = useState<string>("")
  const [selectedMonth, setSelectedMonth] = useState<string>("October 2024")
  const [generatedBill, setGeneratedBill] = useState<GeneratedBill | null>(null)

  const months = [
    "January 2024",
    "February 2024",
    "March 2024",
    "April 2024",
    "May 2024",
    "June 2024",
    "July 2024",
    "August 2024",
    "September 2024",
    "October 2024",
    "November 2024",
    "December 2024",
  ]

  // Billing history dummy data
  const [billingHistory] = useState<BillRecord[]>([
    { id: 1, period: "September 2024", consumption: 720, amount: 2100, status: "Paid", date: "2024-10-05" },
    { id: 2, period: "August 2024", consumption: 450, amount: 900, status: "Paid", date: "2024-09-05" },
    { id: 3, period: "July 2024", consumption: 890, amount: 2950, status: "Paid", date: "2024-08-05" },
    { id: 4, period: "June 2024", consumption: 630, amount: 1650, status: "Paid", date: "2024-07-05" },
  ])

  const calculateBill = () => {
    const consumptionValue = Number.parseFloat(consumption)

    if (!consumptionValue || consumptionValue <= 0) {
      alert("Please enter a valid consumption amount")
      return
    }

    let slab1Amount = 0
    let slab2Amount = 0

    if (consumptionValue <= 500) {
      slab1Amount = consumptionValue * 2
    } else {
      slab1Amount = 500 * 2
      slab2Amount = (consumptionValue - 500) * 5
    }

    setGeneratedBill({
      consumption: consumptionValue,
      month: selectedMonth,
      slab1Amount,
      slab2Amount,
      totalAmount: slab1Amount + slab2Amount,
    })
  }

  const handlePayment = () => {
    if (!generatedBill) return
    alert(`Processing payment of ₹${generatedBill.totalAmount.toFixed(2)} for ${generatedBill.month}`)
    // Here you can integrate with any payment gateway of your choice
  }

  return (
    <div className="p-8 space-y-8 bg-gradient-to-br from-blue-50/30 to-transparent">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Water Billing Dashboard</h1>
        <p className="text-muted-foreground mt-2">Calculate and pay your monthly water bill</p>
      </div>

      <Card className="border-2 border-primary">
        <CardHeader>
          <CardTitle className="text-primary">Generate Bill</CardTitle>
          <CardDescription>Enter your water consumption to calculate the bill</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="consumption">Water Consumption (Liters)</Label>
              <Input
                id="consumption"
                type="number"
                placeholder="Enter consumption"
                value={consumption}
                onChange={(e) => setConsumption(e.target.value)}
                min="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="month">Billing Month</Label>
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger id="month">
                  <SelectValue placeholder="Select month" />
                </SelectTrigger>
                <SelectContent>
                  {months.map((month) => (
                    <SelectItem key={month} value={month}>
                      {month}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button onClick={calculateBill} className="w-full bg-primary hover:bg-primary/90">
                <Calculator className="w-4 h-4 mr-2" />
                Calculate Bill
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {generatedBill && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-2 border-primary bg-gradient-to-br from-blue-50 to-white">
            <CardHeader>
              <CardTitle className="text-primary">Generated Bill - {generatedBill.month}</CardTitle>
              <CardDescription>Your water consumption and charges breakdown</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-sm text-muted-foreground">Total Consumption</span>
                  <span className="font-semibold text-foreground">{generatedBill.consumption} L</span>
                </div>

                {generatedBill.slab1Amount > 0 && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">
                      First {Math.min(generatedBill.consumption, 500)} L @ ₹2/L
                    </span>
                    <span className="font-medium text-foreground">₹{generatedBill.slab1Amount.toFixed(2)}</span>
                  </div>
                )}

                {generatedBill.slab2Amount > 0 && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">{generatedBill.consumption - 500} L @ ₹5/L</span>
                    <span className="font-medium text-foreground">₹{generatedBill.slab2Amount.toFixed(2)}</span>
                  </div>
                )}

                <div className="pt-3 border-t-2 flex justify-between items-center">
                  <span className="text-lg font-semibold text-foreground">Total Amount</span>
                  <span className="text-3xl font-bold text-primary">₹{generatedBill.totalAmount.toFixed(2)}</span>
                </div>

                <div className="pt-2">
                  <div className="px-3 py-2 rounded-lg bg-orange-100 border border-orange-200">
                    <span className="text-xs font-medium text-orange-700">Status: Pending</span>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Button onClick={handlePayment} className="w-full bg-primary hover:bg-primary/90">
                  Pay Now - ₹{generatedBill.totalAmount.toFixed(2)}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Billing Information Card */}
          <Card>
            <CardHeader>
              <CardTitle>Billing Information</CardTitle>
              <CardDescription>Important dates and details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b">
                <span className="text-sm text-muted-foreground">Billing Period</span>
                <span className="font-medium text-foreground">{generatedBill.month}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b">
                <span className="text-sm text-muted-foreground">Consumption</span>
                <span className="font-medium text-foreground">{generatedBill.consumption} Liters</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b">
                <span className="text-sm text-muted-foreground">Slab 1 (0-500L)</span>
                <span className="font-medium text-foreground">₹{generatedBill.slab1Amount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b">
                <span className="text-sm text-muted-foreground">Slab 2 (Above 500L)</span>
                <span className="font-medium text-foreground">₹{generatedBill.slab2Amount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-sm text-muted-foreground">Consumer ID</span>
                <span className="font-medium text-foreground">WTR-2024-001</span>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Bill Breakdown Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Average Monthly Bill
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">₹1,650</p>
            <p className="text-xs text-muted-foreground mt-2">Based on last 4 months</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Calculator className="w-4 h-4" />
              Total Paid (2024)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">₹7,600</p>
            <p className="text-xs text-muted-foreground mt-2">4 bills paid</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Next Due Date
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">Nov 5</p>
            <p className="text-xs text-green-600 mt-2">15 days remaining</p>
          </CardContent>
        </Card>
      </div>

      {/* Billing History Section */}
      <Card>
        <CardHeader>
          <CardTitle>Billing History</CardTitle>
          <CardDescription>Your past water consumption and billing records</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Billing Period</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Consumption (L)</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Amount (₹)</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Action</th>
                </tr>
              </thead>
              <tbody>
                {billingHistory.map((bill) => (
                  <tr key={bill.id} className="border-b border-border hover:bg-muted/50">
                    <td className="py-3 px-4 text-foreground font-medium">{bill.period}</td>
                    <td className="py-3 px-4 text-foreground">{bill.consumption.toLocaleString()}</td>
                    <td className="py-3 px-4 font-semibold text-foreground">₹{bill.amount.toLocaleString()}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          bill.status === "Paid" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {bill.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <Button variant="ghost" size="sm" className="h-8">
                        <Download className="w-3 h-3 mr-1" />
                        Invoice
                      </Button>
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

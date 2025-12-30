"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, ChevronUp } from "lucide-react"

const complaintsData = [
  {
    id: "C001",
    user: "John Smith",
    household: "HH001",
    issue: "Low Pressure",
    status: "Pending",
    date: "2 hours ago",
    priority: "High",
  },
  {
    id: "C002",
    user: "Sarah Johnson",
    household: "HH002",
    issue: "Poor Quality",
    status: "Pending",
    date: "4 hours ago",
    priority: "High",
  },
  {
    id: "C003",
    user: "Michael Brown",
    household: "HH003",
    issue: "Leak Detected",
    status: "In Progress",
    date: "6 hours ago",
    priority: "Critical",
  },
  {
    id: "C004",
    user: "Emily Davis",
    household: "HH004",
    issue: "Billing Issue",
    status: "Resolved",
    date: "1 day ago",
    priority: "Medium",
  },
  {
    id: "C005",
    user: "Robert Wilson",
    household: "HH005",
    issue: "Low Pressure",
    status: "Pending",
    date: "2 days ago",
    priority: "Medium",
  },
  {
    id: "C006",
    user: "Lisa Anderson",
    household: "HH006",
    issue: "Meter Malfunction",
    status: "In Progress",
    date: "3 days ago",
    priority: "High",
  },
  {
    id: "C007",
    user: "James Taylor",
    household: "HH007",
    issue: "Water Discoloration",
    status: "Resolved",
    date: "4 days ago",
    priority: "Medium",
  },
  {
    id: "C008",
    user: "Jennifer White",
    household: "HH008",
    issue: "No Water Supply",
    status: "Resolved",
    date: "5 days ago",
    priority: "Critical",
  },
]

export default function ComplaintsPage() {
  const [sortBy, setSortBy] = useState<"date" | "priority">("date")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

  const sortedComplaints = [...complaintsData].sort((a, b) => {
    if (sortBy === "date") {
      return sortOrder === "asc" ? 0 : 0
    }
    const priorityOrder = { Critical: 3, High: 2, Medium: 1 }
    const aVal = priorityOrder[a.priority as keyof typeof priorityOrder] || 0
    const bVal = priorityOrder[b.priority as keyof typeof priorityOrder] || 0
    return sortOrder === "asc" ? aVal - bVal : bVal - aVal
  })

  const pendingCount = complaintsData.filter((c) => c.status === "Pending").length
  const inProgressCount = complaintsData.filter((c) => c.status === "In Progress").length
  const resolvedCount = complaintsData.filter((c) => c.status === "Resolved").length

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Critical":
        return "bg-red-100 text-red-800"
      case "High":
        return "bg-orange-100 text-orange-800"
      case "Medium":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-gray-100 text-gray-800"
      case "In Progress":
        return "bg-blue-100 text-blue-800"
      case "Resolved":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Complaints Management</h1>
        <p className="text-muted-foreground mt-1">Track and resolve customer complaints</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Complaints</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{complaintsData.length}</div>
            <p className="text-xs text-muted-foreground mt-1">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">{pendingCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting action</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{inProgressCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Being handled</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Resolved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{resolvedCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Completed</p>
          </CardContent>
        </Card>
      </div>

      {/* Complaints Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Complaints</CardTitle>
          <CardDescription>Manage and track all customer complaints</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold">Complaint ID</th>
                  <th className="text-left py-3 px-4 font-semibold">User / Household</th>
                  <th className="text-left py-3 px-4 font-semibold">Issue</th>
                  <th className="text-left py-3 px-4 font-semibold">
                    <button
                      onClick={() => {
                        setSortBy("priority")
                        setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                      }}
                      className="flex items-center gap-2 hover:text-primary"
                    >
                      Priority
                      {sortBy === "priority" &&
                        (sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />)}
                    </button>
                  </th>
                  <th className="text-left py-3 px-4 font-semibold">Status</th>
                  <th className="text-left py-3 px-4 font-semibold">Date</th>
                  <th className="text-left py-3 px-4 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {sortedComplaints.map((complaint) => (
                  <tr key={complaint.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4 font-semibold">{complaint.id}</td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-semibold">{complaint.user}</p>
                        <p className="text-xs text-muted-foreground">{complaint.household}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4">{complaint.issue}</td>
                    <td className="py-3 px-4">
                      <Badge className={getPriorityColor(complaint.priority)}>{complaint.priority}</Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Badge className={getStatusColor(complaint.status)}>{complaint.status}</Badge>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{complaint.date}</td>
                    <td className="py-3 px-4">
                      {complaint.status !== "Resolved" && (
                        <Button variant="outline" size="sm">
                          Update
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

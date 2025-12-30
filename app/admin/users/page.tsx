"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, ChevronUp, ChevronDown } from "lucide-react"

const usersData = [
  { id: "HH001", name: "John Smith", consumption: 245, quality: "Good", lastUpdate: "2 hours ago" },
  { id: "HH002", name: "Sarah Johnson", consumption: 312, quality: "Good", lastUpdate: "1 hour ago" },
  { id: "HH003", name: "Michael Brown", consumption: 198, quality: "Moderate", lastUpdate: "3 hours ago" },
  { id: "HH004", name: "Emily Davis", consumption: 267, quality: "Good", lastUpdate: "30 mins ago" },
  { id: "HH005", name: "Robert Wilson", consumption: 421, quality: "Poor", lastUpdate: "4 hours ago" },
  { id: "HH006", name: "Lisa Anderson", consumption: 289, quality: "Good", lastUpdate: "1 hour ago" },
  { id: "HH007", name: "James Taylor", consumption: 156, quality: "Good", lastUpdate: "45 mins ago" },
  { id: "HH008", name: "Jennifer White", consumption: 334, quality: "Moderate", lastUpdate: "2 hours ago" },
]

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState<"name" | "consumption">("name")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")

  const filteredUsers = usersData
    .filter(
      (user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.id.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .sort((a, b) => {
      const aVal = sortBy === "name" ? a.name : a.consumption
      const bVal = sortBy === "name" ? b.name : b.consumption

      if (typeof aVal === "string") {
        return sortOrder === "asc" ? aVal.localeCompare(bVal as string) : (bVal as string).localeCompare(aVal)
      }
      return sortOrder === "asc" ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number)
    })

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case "Good":
        return "text-green-600"
      case "Moderate":
        return "text-yellow-600"
      case "Poor":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Users & Households</h1>
        <p className="text-muted-foreground mt-1">Manage and monitor all connected households</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Household Directory</CardTitle>
          <CardDescription>View and manage water consumption for each household</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search Bar */}
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or household ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold">
                    <button
                      onClick={() => {
                        setSortBy("name")
                        setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                      }}
                      className="flex items-center gap-2 hover:text-primary"
                    >
                      Household ID / Name
                      {sortBy === "name" &&
                        (sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />)}
                    </button>
                  </th>
                  <th className="text-left py-3 px-4 font-semibold">
                    <button
                      onClick={() => {
                        setSortBy("consumption")
                        setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                      }}
                      className="flex items-center gap-2 hover:text-primary"
                    >
                      Consumption (L)
                      {sortBy === "consumption" &&
                        (sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />)}
                    </button>
                  </th>
                  <th className="text-left py-3 px-4 font-semibold">Water Quality</th>
                  <th className="text-left py-3 px-4 font-semibold">Last Update</th>
                  <th className="text-left py-3 px-4 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-semibold">{user.id}</p>
                        <p className="text-xs text-muted-foreground">{user.name}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-semibold">{user.consumption}</td>
                    <td className="py-3 px-4">
                      <span className={`font-semibold ${getQualityColor(user.quality)}`}>{user.quality}</span>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{user.lastUpdate}</td>
                    <td className="py-3 px-4">
                      <Button variant="outline" size="sm">
                        View Details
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

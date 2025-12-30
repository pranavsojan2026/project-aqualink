"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MessageSquare, CheckCircle, Clock, AlertCircle, Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { submitComplaint, getUserComplaints, type Complaint } from "@/lib/complaints"
import { getCurrentUser } from "@/lib/auth"

export default function ComplaintsUser() {
  const [formData, setFormData] = useState({
    household_id: "",
    category: "",
    subject: "",
    description: "",
  })

  const [showSuccess, setShowSuccess] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [userComplaints, setUserComplaints] = useState<Complaint[]>([])

  // Fetch user data and complaints on mount
  useEffect(() => {
    fetchUserData()
    fetchComplaints()
  }, [])

  const fetchUserData = async () => {
    try {
      const user = await getCurrentUser()
      if (user) {
        // You can set household_id from user data if available
        // For now, using a default or from user profile
        setFormData(prev => ({
          ...prev,
          household_id: user.household_id || `AQL-${new Date().getFullYear()}-${user.id?.slice(0, 6)}`
        }))
      }
    } catch (err) {
      console.error("Error fetching user data:", err)
    }
  }

  const fetchComplaints = async () => {
    setIsLoading(true)
    try {
      const { data, error } = await getUserComplaints()
      
      if (error) {
        setError(error)
      } else if (data) {
        setUserComplaints(data)
      }
    } catch (err) {
      console.error("Error fetching complaints:", err)
      setError("Failed to load complaints")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Validation
    if (!formData.category || !formData.subject || !formData.description) {
      setError("Please fill in all required fields")
      return
    }

    if (!formData.household_id) {
      setError("Household ID is required")
      return
    }

    setIsSubmitting(true)

    try {
      console.log("Submitting complaint with data:", formData)
      
      const { data, error } = await submitComplaint({
        household_id: formData.household_id,
        category: formData.category,
        subject: formData.subject,
        description: formData.description,
      })

      console.log("Submit result:", { data, error })

      if (error) {
        console.error("Submit error:", error)
        setError(`Error: ${error}`)
      } else if (data) {
        console.log("Complaint submitted successfully:", data)
        setShowSuccess(true)
        
        // Reset form
        setFormData(prev => ({
          household_id: prev.household_id,
          category: "",
          subject: "",
          description: "",
        }))

        // Refresh complaints list
        await fetchComplaints()

        // Hide success message after 3 seconds
        setTimeout(() => setShowSuccess(false), 3000)
      } else {
        console.warn("No data and no error returned")
        setError("Submission completed but no confirmation received. Please refresh to check if complaint was saved.")
      }
    } catch (err: any) {
      console.error("Exception during complaint submission:", err)
      setError(err.message || "Failed to submit complaint. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-orange-500"
      case "In Progress":
        return "bg-blue-500"
      case "Resolved":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Pending":
        return <Clock className="w-4 h-4" />
      case "In Progress":
        return <AlertCircle className="w-4 h-4" />
      case "Resolved":
        return <CheckCircle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Complaints</h1>
        <p className="text-muted-foreground mt-1">Submit and track your water service complaints</p>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <p className="text-green-800 font-medium">Your complaint has been submitted successfully.</p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {/* Complaint Submission Form */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-blue-600" />
            Submit New Complaint
          </CardTitle>
          <CardDescription>
            Fill out the form below to submit a complaint. Our team will review and respond shortly.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Household ID */}
            <div className="space-y-2">
              <Label htmlFor="household_id">Household ID</Label>
              <Input 
                id="household_id" 
                value={formData.household_id} 
                readOnly 
                disabled 
                className="bg-muted" 
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category">Complaint Category *</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Water Quality">Water Quality</SelectItem>
                  <SelectItem value="Low Water Supply">Low Water Supply</SelectItem>
                  <SelectItem value="Leakage">Leakage</SelectItem>
                  <SelectItem value="Incorrect Billing">Incorrect Billing</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Subject */}
            <div className="space-y-2">
              <Label htmlFor="subject">Complaint Subject *</Label>
              <Input
                id="subject"
                placeholder="Brief summary of your issue"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Detailed Description *</Label>
              <Textarea
                id="description"
                placeholder="Please describe your complaint in detail..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={5}
                className="resize-none"
              />
            </div>

            {/* Submit Button */}
            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Complaint"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Previous Complaints */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Your Complaints History</CardTitle>
          <CardDescription>Track the status of your submitted complaints</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
              <span className="ml-2 text-muted-foreground">Loading complaints...</span>
            </div>
          ) : userComplaints.length === 0 ? (
            <div className="text-center py-12">
              <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No complaints submitted yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {userComplaints.map((complaint) => (
                <div
                  key={complaint.id}
                  className="border rounded-lg p-4 hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-foreground">{complaint.subject}</h4>
                      <p className="text-sm text-muted-foreground">
                        ID: {complaint.complaint_id} • {complaint.created_at ? new Date(complaint.created_at).toLocaleDateString() : 'N/A'}
                      </p>
                    </div>
                    <Badge className={`${getStatusColor(complaint.status || 'Pending')} flex items-center gap-1`}>
                      {getStatusIcon(complaint.status || 'Pending')}
                      {complaint.status}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm">
                      <span className="font-medium">Category:</span> {complaint.category}
                    </p>
                    <p className="text-sm text-muted-foreground">{complaint.description}</p>
                    {complaint.resolution_notes && (
                      <div className="bg-green-50 border border-green-200 rounded p-3 mt-2">
                        <p className="text-sm font-medium text-green-900">Resolution:</p>
                        <p className="text-sm text-green-800">{complaint.resolution_notes}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
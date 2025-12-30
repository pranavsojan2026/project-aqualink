"use client"

import { useState } from "react"
import Sidebar from "./components/sidebar"
import DashboardOverview from "./components/dashboard-overview"
import WaterConsumption from "./components/water-consumption"
import WaterQuality from "./components/water-quality"
import LeakAlerts from "./components/leak-alerts"
import PaymentBilling from "./components/payment-billing"
import ComplaintsUser from "./components/complaints"
import Settings from "./components/settings"

export default function Home() {
  const [currentPage, setCurrentPage] = useState("dashboard")

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardOverview />
      case "consumption":
        return <WaterConsumption />
      case "quality":
        return <WaterQuality />
      case "alerts":
        return <LeakAlerts />
      case "billing":
        return <PaymentBilling />
      case "complaints":
        return <ComplaintsUser />
      case "settings":
        return <Settings />
      default:
        return <DashboardOverview />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1 overflow-auto">{renderPage()}</main>
    </div>
  )
}

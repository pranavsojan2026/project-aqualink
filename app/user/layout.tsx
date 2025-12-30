import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Smart Water - Dashboard",
  description: "Smart Water Management System Dashboard",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
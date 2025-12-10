"use client"

import * as React from "react"
import { SidebarMenu } from "./sidebar-menu"

interface MainLayoutProps {
  children: React.ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex h-screen w-full overflow-hidden">
      <SidebarMenu />
      <main className="flex-1 overflow-hidden">{children}</main>
    </div>
  )
}


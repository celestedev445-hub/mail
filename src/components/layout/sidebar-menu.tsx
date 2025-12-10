"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Mail,
  Users,
  Calendar,
  CheckSquare,
  StickyNote,
  Settings,
  LogOut,
  User,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface MenuItem {
  title: string
  icon: React.ElementType
  href: string
  badge?: number
}

const menuItems: MenuItem[] = [
  {
    title: "Emails",
    icon: Mail,
    href: "/",
    badge: 12,
  },
  {
    title: "Contacts",
    icon: Users,
    href: "/contacts",
    badge: 6,
  },
  {
    title: "Calendrier",
    icon: Calendar,
    href: "/calendar",
    badge: 4,
  },
  {
    title: "Tâches",
    icon: CheckSquare,
    href: "/tasks",
    badge: 10,
  },
  {
    title: "Notes",
    icon: StickyNote,
    href: "/notes",
    badge: 5,
  },
]

export function SidebarMenu() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-20 flex-col border-r bg-background">
      {/* Logo / Brand */}
      <div className="flex h-16 items-center justify-center border-b">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Mail className="h-5 w-5" />
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex flex-1 flex-col items-center gap-1 p-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          
          return (
            <Link key={item.href} href={item.href} className="w-full">
              <div
                className={cn(
                  "relative flex flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 transition-colors hover:bg-accent hover:text-accent-foreground",
                  isActive && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                )}
              >
                <div className="relative">
                  <Icon className="h-5 w-5" />
                  {item.badge && (
                    <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-secondary text-[9px] font-semibold text-secondary-foreground">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-medium leading-none">
                  {item.title}
                </span>
              </div>
            </Link>
          )
        })}
      </nav>

      <Separator />

      {/* Bottom Section - User Settings */}
      <div className="flex flex-col items-center gap-1 p-2">
        <Link href="/settings" className="w-full">
          <div
            className={cn(
              "flex flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 transition-colors hover:bg-accent hover:text-accent-foreground",
              pathname === "/settings" && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
            )}
          >
            <Settings className="h-5 w-5" />
            <span className="text-[10px] font-medium leading-none">
              Paramètres
            </span>
          </div>
        </Link>

        <button className="w-full">
          <div className="flex flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 transition-colors hover:bg-accent hover:text-accent-foreground">
            <Avatar className="h-6 w-6">
              <AvatarImage src="/avatars/user.png" alt="Utilisateur" />
              <AvatarFallback>
                <User className="h-3 w-3" />
              </AvatarFallback>
            </Avatar>
            <span className="text-[10px] font-medium leading-none">
              Compte
            </span>
          </div>
        </button>
      </div>
    </div>
  )
}


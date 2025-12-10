"use client"

import * as React from "react"
import { ChevronsUpDown, Plus } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

interface AccountSwitcherProps {
  isCollapsed: boolean
  accounts: {
    label: string
    email: string
    icon: React.ReactNode
  }[]
}

export function AccountSwitcher({
  isCollapsed,
  accounts,
}: AccountSwitcherProps) {
  const [selectedAccount, setSelectedAccount] = React.useState<string>(
    accounts[0].email
  )

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size={isCollapsed ? "icon" : "default"}
          className={isCollapsed ? "h-9 w-9" : "w-full justify-between"}
        >
          {!isCollapsed && (
            <span className="flex items-center gap-2">
              {accounts.find((account) => account.email === selectedAccount)
                ?.icon}
              <span>
                {
                  accounts.find((account) => account.email === selectedAccount)
                    ?.label
                }
              </span>
            </span>
          )}
          {isCollapsed &&
            accounts.find((account) => account.email === selectedAccount)?.icon}
          {!isCollapsed && <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Comptes</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {accounts.map((account) => (
          <DropdownMenuItem
            key={account.email}
            onSelect={() => setSelectedAccount(account.email)}
            className="gap-2"
          >
            {account.icon}
            <div className="flex flex-col">
              <span className="text-sm font-medium">{account.label}</span>
              <span className="text-xs text-muted-foreground">
                {account.email}
              </span>
            </div>
            <DropdownMenuShortcut>⌘{accounts.indexOf(account) + 1}</DropdownMenuShortcut>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Plus className="mr-2 h-4 w-4" />
          Ajouter un compte
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}


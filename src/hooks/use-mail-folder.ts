"use client"

import { useState } from "react"

export type MailFolder = 
  | "inbox" 
  | "drafts" 
  | "sent" 
  | "junk" 
  | "trash" 
  | "archive"
  | "social"
  | "updates"
  | "forums"
  | "shopping"
  | "promotions"

export function useMailFolder() {
  const [activeFolder, setActiveFolder] = useState<MailFolder>("inbox")

  return {
    activeFolder,
    setActiveFolder,
  }
}


"use client"

import { useState } from "react"
import { Mail, mails as initialMails, MailFolder } from "@/lib/data"

// Initialiser les emails avec folder: "inbox" par défaut
const mailsWithFolders = initialMails.map((mail) => ({
  ...mail,
  folder: (mail.folder || "inbox") as MailFolder,
}))

export function useMail() {
  const [mails, setMails] = useState<Mail[]>(mailsWithFolders)
  const [selectedMail, setSelectedMail] = useState<Mail | null>(mails[0])
  const [activeFolder, setActiveFolder] = useState<MailFolder | string>("inbox")

  const toggleRead = (id: string) => {
    setMails((prev) =>
      prev.map((mail) =>
        mail.id === id ? { ...mail, read: !mail.read } : mail
      )
    )
    if (selectedMail?.id === id) {
      setSelectedMail((prev) => (prev ? { ...prev, read: !prev.read } : null))
    }
  }

  const archiveMail = (id: string) => {
    setMails((prev) =>
      prev.map((mail) =>
        mail.id === id ? { ...mail, folder: "archive", archived: true } : mail
      )
    )
    if (selectedMail?.id === id) {
      const filtered = getFilteredMails(activeFolder)
      setSelectedMail(filtered[0] || null)
    }
  }

  const deleteMail = (id: string) => {
    setMails((prev) =>
      prev.map((mail) =>
        mail.id === id ? { ...mail, folder: "trash", deleted: true } : mail
      )
    )
    if (selectedMail?.id === id) {
      const filtered = getFilteredMails(activeFolder)
      setSelectedMail(filtered[0] || null)
    }
  }

  const moveToJunk = (id: string) => {
    setMails((prev) =>
      prev.map((mail) => (mail.id === id ? { ...mail, folder: "junk" } : mail))
    )
  }

  const getFilteredMails = (folder: MailFolder | string) => {
    // Dossiers principaux
    if (["inbox", "drafts", "sent", "junk", "trash", "archive"].includes(folder)) {
      return mails.filter((mail) => mail.folder === folder)
    }
    
    // Catégories basées sur les labels
    const categoryMap: Record<string, string[]> = {
      social: ["réseaux sociaux", "social"],
      updates: ["mises à jour", "updates"],
      forums: ["forums"],
      shopping: ["achats", "shopping"],
      promotions: ["promotions"],
    }

    const keywords = categoryMap[folder] || []
    return mails.filter((mail) =>
      mail.labels.some((label) =>
        keywords.some((keyword) => label.toLowerCase().includes(keyword.toLowerCase()))
      ) && mail.folder === "inbox"
    )
  }

  const searchMails = (query: string, folder: MailFolder | string) => {
    const filtered = getFilteredMails(folder)
    if (!query) return filtered
    return filtered.filter(
      (mail) =>
        mail.name.toLowerCase().includes(query.toLowerCase()) ||
        mail.subject.toLowerCase().includes(query.toLowerCase()) ||
        mail.text.toLowerCase().includes(query.toLowerCase())
    )
  }

  const sendReply = (mailId: string, message: string) => {
    // Dans une vraie application, cela enverrait un email
    console.log(`Reply to ${mailId}: ${message}`)
    return true
  }

  const sendMail = (mailData: {
    to: string
    subject: string
    message: string
    folder?: MailFolder
  }) => {
    const newMail: Mail = {
      id: (mails.length + 1).toString(),
      name: "Moi",
      email: "moi@exemple.com",
      subject: mailData.subject,
      text: mailData.message,
      date: new Date().toISOString(),
      read: true,
      labels: [],
      folder: mailData.folder || "sent",
    }

    setMails((prev) => [newMail, ...prev])
    return true
  }

  const saveDraft = (mailData: {
    to: string
    subject: string
    message: string
  }) => {
    const draftMail: Mail = {
      id: `draft-${Date.now()}`,
      name: mailData.to || "Destinataire",
      email: mailData.to,
      subject: mailData.subject || "(Sans objet)",
      text: mailData.message,
      date: new Date().toISOString(),
      read: true,
      labels: ["brouillon"],
      folder: "drafts",
    }

    setMails((prev) => [draftMail, ...prev])
    return true
  }

  return {
    mails,
    selectedMail,
    setSelectedMail,
    activeFolder,
    setActiveFolder,
    toggleRead,
    archiveMail,
    deleteMail,
    moveToJunk,
    searchMails,
    sendReply,
    sendMail,
    saveDraft,
    getFilteredMails,
  }
}


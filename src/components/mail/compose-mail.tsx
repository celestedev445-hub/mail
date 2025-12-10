"use client"

import * as React from "react"
import { Paperclip, Send, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

interface ComposeMailProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  defaultTo?: string
  defaultSubject?: string
  defaultMessage?: string
  mode?: "new" | "reply" | "forward"
  onSend?: (mail: {
    to: string
    subject: string
    message: string
  }) => void
}

export function ComposeMail({
  open,
  onOpenChange,
  defaultTo = "",
  defaultSubject = "",
  defaultMessage = "",
  mode = "new",
  onSend,
}: ComposeMailProps) {
  const { toast } = useToast()
  const [to, setTo] = React.useState(defaultTo)
  const [subject, setSubject] = React.useState(defaultSubject)
  const [message, setMessage] = React.useState(defaultMessage)

  React.useEffect(() => {
    if (open) {
      setTo(defaultTo)
      setSubject(defaultSubject)
      setMessage(defaultMessage)
    }
  }, [open, defaultTo, defaultSubject, defaultMessage])

  const handleSend = () => {
    if (!to || !subject || !message) {
      toast({
        title: "Champs requis",
        description: "Veuillez remplir tous les champs requis.",
        variant: "destructive",
      })
      return
    }

    onSend?.({ to, subject, message })
    
    toast({
      title: mode === "reply" ? "Réponse envoyée" : "Email envoyé",
      description: `Votre ${mode === "reply" ? "réponse a" : "email a"} été envoyé${mode === "reply" ? "e" : ""} avec succès.`,
    })

    // Reset form
    setTo("")
    setSubject("")
    setMessage("")
    onOpenChange(false)
  }

  const getTitle = () => {
    switch (mode) {
      case "reply":
        return "Répondre"
      case "forward":
        return "Transférer"
      default:
        return "Nouveau message"
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{getTitle()}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="to">Destinataire</Label>
            <Input
              id="to"
              placeholder="email@exemple.com"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="subject">Objet</Label>
            <Input
              id="subject"
              placeholder="Objet du message"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              placeholder="Écrivez votre message ici..."
              className="min-h-[200px]"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <Button variant="outline" size="sm">
            <Paperclip className="mr-2 h-4 w-4" />
            Joindre un fichier
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Annuler
            </Button>
            <Button onClick={handleSend}>
              <Send className="mr-2 h-4 w-4" />
              Envoyer
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}


"use client"

import * as React from "react"
import { Send, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { RichTextEditor, type Attachment } from "@/components/ui/rich-text-editor"
import { useToast } from "@/hooks/use-toast"

interface ComposeViewProps {
  defaultTo?: string
  defaultSubject?: string
  defaultMessage?: string
  mode?: "new" | "reply" | "forward"
  onSend?: (mail: {
    to: string
    subject: string
    message: string
  }) => void
  onClose?: () => void
}

export function ComposeView({
  defaultTo = "",
  defaultSubject = "",
  defaultMessage = "",
  mode = "new",
  onSend,
  onClose,
}: ComposeViewProps) {
  const { toast } = useToast()
  const [to, setTo] = React.useState(defaultTo)
  const [subject, setSubject] = React.useState(defaultSubject)
  const [message, setMessage] = React.useState(defaultMessage)
  const [attachments, setAttachments] = React.useState<Attachment[]>([])

  React.useEffect(() => {
    setTo(defaultTo)
    setSubject(defaultSubject)
    setMessage(defaultMessage)
  }, [defaultTo, defaultSubject, defaultMessage])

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
    onClose?.()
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
    <div className="flex h-full flex-col">
      <div className="flex items-center p-2">
        <h1 className="text-base font-semibold">{getTitle()}</h1>
        <Button
          variant="ghost"
          size="icon"
          className="ml-auto"
          onClick={onClose}
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Fermer</span>
        </Button>
      </div>
      <Separator />
      <div className="flex-1 overflow-y-auto">
        <div className="grid gap-4 p-4">
          <div className="grid gap-2">
            <Label htmlFor="to" className="text-sm font-medium">Destinataire</Label>
            <Input
              id="to"
              placeholder="email@exemple.com"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="text-sm"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="subject" className="text-sm font-medium">Objet</Label>
            <Input
              id="subject"
              placeholder="Objet du message"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="text-sm"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="message" className="text-sm font-medium">Message</Label>
            <RichTextEditor
              content={message}
              onChange={setMessage}
              onAttachmentsChange={setAttachments}
              placeholder="Écrivez votre message ici..."
              className="min-h-[300px]"
            />
          </div>
        </div>
      </div>
      <Separator />
      <div className="flex items-center justify-end p-4 gap-2">
        <Button variant="outline" onClick={onClose}>
          Annuler
        </Button>
        <Button onClick={handleSend}>
          <Send className="mr-2 h-4 w-4" />
          Envoyer
        </Button>
      </div>
    </div>
  )
}


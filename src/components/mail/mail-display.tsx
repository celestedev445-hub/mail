"use client"

import * as React from "react"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import {
  Archive,
  ArchiveX,
  Clock,
  Forward,
  MoreVertical,
  Reply,
  ReplyAll,
  Trash2,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useToast } from "@/hooks/use-toast"
import { Mail } from "@/lib/data"

interface MailDisplayProps {
  mail: Mail | null
  onToggleRead: (id: string) => void
  onArchive: (id: string) => void
  onDelete: (id: string) => void
  onMoveToJunk?: (id: string) => void
  onSendReply: (mailId: string, message: string) => boolean
  onReply?: (mail: Mail) => void
  onReplyAll?: (mail: Mail) => void
  onForward?: (mail: Mail) => void
}

export function MailDisplay({
  mail,
  onToggleRead,
  onArchive,
  onDelete,
  onMoveToJunk,
  onSendReply,
  onReply,
  onReplyAll,
  onForward,
}: MailDisplayProps) {
  const { toast } = useToast()
  const [showDeleteDialog, setShowDeleteDialog] = React.useState(false)
  const [showArchiveDialog, setShowArchiveDialog] = React.useState(false)

  if (!mail) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <div className="text-center text-muted-foreground">
          Aucun message sélectionné
        </div>
      </div>
    )
  }

  const handleArchive = () => {
    onArchive(mail.id)
    setShowArchiveDialog(false)
    toast({
      title: "Email archivé",
      description: "L'email a été archivé avec succès.",
    })
  }

  const handleDelete = () => {
    onDelete(mail.id)
    setShowDeleteDialog(false)
    toast({
      title: "Email supprimé",
      description: "L'email a été supprimé définitivement.",
      variant: "destructive",
    })
  }

  const handleToggleRead = () => {
    onToggleRead(mail.id)
    toast({
      title: mail.read ? "Marqué comme non lu" : "Marqué comme lu",
      description: `L'email a été marqué comme ${mail.read ? "non lu" : "lu"}.`,
    })
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center p-2">
        <div className="flex items-center gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                disabled={!mail}
                onClick={() => setShowArchiveDialog(true)}
              >
                <Archive className="h-4 w-4" />
                <span className="sr-only">Archiver</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Archiver</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                disabled={!mail}
                onClick={() => {
                  if (mail) {
                    onMoveToJunk?.(mail.id)
                    toast({
                      title: "Déplacé vers indésirables",
                      description: "L'email a été marqué comme indésirable.",
                    })
                  }
                }}
              >
                <ArchiveX className="h-4 w-4" />
                <span className="sr-only">Déplacer vers indésirables</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Déplacer vers indésirables</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                disabled={!mail}
                onClick={() => setShowDeleteDialog(true)}
              >
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">Déplacer vers la corbeille</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Déplacer vers la corbeille</TooltipContent>
          </Tooltip>
          <Separator orientation="vertical" className="mx-1 h-6" />
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" disabled={!mail}>
                <Clock className="h-4 w-4" />
                <span className="sr-only">Reporter</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Reporter</TooltipContent>
          </Tooltip>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                disabled={!mail}
                onClick={() => mail && onReply?.(mail)}
              >
                <Reply className="h-4 w-4" />
                <span className="sr-only">Répondre</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Répondre</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                disabled={!mail}
                onClick={() => mail && onReplyAll?.(mail)}
              >
                <ReplyAll className="h-4 w-4" />
                <span className="sr-only">Répondre à tous</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Répondre à tous</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                disabled={!mail}
                onClick={() => mail && onForward?.(mail)}
              >
                <Forward className="h-4 w-4" />
                <span className="sr-only">Transférer</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Transférer</TooltipContent>
          </Tooltip>
          <Separator orientation="vertical" className="mx-2 h-6" />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" disabled={!mail}>
                <MoreVertical className="h-4 w-4" />
                <span className="sr-only">Plus</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleToggleRead}>
                {mail.read ? "Marquer comme non lu" : "Marquer comme lu"}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  toast({
                    title: "Ajouté aux favoris",
                    description: "L'email a été ajouté à vos favoris.",
                  })
                }}
              >
                Ajouter aux favoris
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  toast({
                    title: "Label ajouté",
                    description: "Un label a été ajouté à cet email.",
                  })
                }}
              >
                Ajouter un label
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <Separator />
      <div className="flex flex-1 flex-col overflow-y-auto">
        <div className="flex items-start p-4">
          <div className="flex items-start gap-4 text-sm">
            <Avatar>
              <AvatarImage alt={mail.name} />
              <AvatarFallback>
                {mail.name
                  .split(" ")
                  .map((chunk) => chunk[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="grid gap-1">
              <div className="font-semibold">{mail.name}</div>
              <div className="line-clamp-1 text-xs">{mail.subject}</div>
              <div className="line-clamp-1 text-xs">
                <span className="font-medium">Reply-To:</span> {mail.email}
              </div>
            </div>
          </div>
          {mail.date && (
            <div className="ml-auto text-xs text-muted-foreground">
              {format(new Date(mail.date), "PPpp", { locale: fr })}
            </div>
          )}
        </div>
        <Separator />
        <div className="flex-1 whitespace-pre-wrap p-4 text-sm">
          {mail.text}
        </div>
      </div>

      {/* Delete Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Êtes-vous sûr ?</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action supprimera définitivement cet email. Cette action ne
              peut pas être annulée.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Archive Dialog */}
      <AlertDialog
        open={showArchiveDialog}
        onOpenChange={setShowArchiveDialog}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Archiver cet email ?</AlertDialogTitle>
            <AlertDialogDescription>
              Cet email sera déplacé vers vos archives. Vous pourrez toujours
              y accéder plus tard.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={handleArchive}>
              Archiver
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}


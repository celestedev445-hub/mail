"use client"

import * as React from "react"
import {
  Archive,
  ArchiveX,
  File,
  Inbox,
  MessagesSquare,
  Pencil,
  Search,
  Send,
  ShoppingCart,
  Trash2,
  Users2,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TooltipProvider } from "@/components/ui/tooltip"
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable"
import { AccountSwitcher } from "./account-switcher"
import { ComposeView } from "./compose-view"
import { MailDisplay } from "./mail-display"
import { MailList } from "./mail-list"
import { Nav } from "./nav"
import { useMail } from "@/hooks/use-mail"

interface MailProps {
  defaultLayout: number[] | undefined
  defaultCollapsed?: boolean
  navCollapsedSize: number
}

export function Mail({
  defaultLayout = [20, 32, 48],
  defaultCollapsed = false,
  navCollapsedSize,
}: MailProps) {
  const [isCollapsed, setIsCollapsed] = React.useState(defaultCollapsed)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [composeOpen, setComposeOpen] = React.useState(false)
  const [composeMode, setComposeMode] = React.useState<"new" | "reply" | "forward">("new")
  const [composeDefaults, setComposeDefaults] = React.useState({
    to: "",
    subject: "",
    message: "",
  })
  
  const {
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
  } = useMail()

  const filteredMails = searchQuery 
    ? searchMails(searchQuery, activeFolder) 
    : getFilteredMails(activeFolder)

  // Mettre à jour le titre en fonction du dossier actif
  const getFolderTitle = (folder: string) => {
    const titles: Record<string, string> = {
      inbox: "Boîte de réception",
      drafts: "Brouillons",
      sent: "Envoyés",
      junk: "Indésirables",
      trash: "Corbeille",
      archive: "Archives",
      social: "Réseaux sociaux",
      updates: "Mises à jour",
      forums: "Forums",
      shopping: "Achats",
      promotions: "Promotions",
    }
    return titles[folder] || "Boîte de réception"
  }

  return (
    <TooltipProvider delayDuration={0}>
      <ResizablePanelGroup
        direction="horizontal"
        onLayout={(sizes: number[]) => {
          document.cookie = `react-resizable-panels:layout=${JSON.stringify(
            sizes
          )}`
        }}
        className="h-full items-stretch"
      >
        {/* Sidebar */}
        <ResizablePanel
          defaultSize={defaultLayout[0]}
          collapsedSize={navCollapsedSize}
          collapsible={true}
          minSize={15}
          maxSize={20}
          onCollapse={() => {
            setIsCollapsed(true)
            document.cookie = `react-resizable-panels:collapsed=${JSON.stringify(
              true
            )}`
          }}
          onExpand={() => {
            setIsCollapsed(false)
            document.cookie = `react-resizable-panels:collapsed=${JSON.stringify(
              false
            )}`
          }}
          className={cn(
            isCollapsed &&
              "min-w-[50px] transition-all duration-300 ease-in-out"
          )}
        >
          <div className={cn("flex h-[52px] items-center justify-center", isCollapsed ? "h-[52px]" : "px-2")}>
            <AccountSwitcher
              isCollapsed={isCollapsed}
              accounts={[
                {
                  label: "Alicia Koch",
                  email: "alicia@example.com",
                  icon: (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z" />
                      <path d="M10 2c1 .5 2 2 2 5" />
                    </svg>
                  ),
                },
                {
                  label: "Acme Inc",
                  email: "hi@acme.ai",
                  icon: (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <rect width="20" height="14" x="2" y="5" rx="2" />
                      <path d="M2 10h20" />
                    </svg>
                  ),
                },
              ]}
            />
          </div>
          <Separator />
          <div className={cn("px-2 py-2", isCollapsed && "px-2")}>
            {!isCollapsed ? (
              <Button
                onClick={() => {
                  setComposeMode("new")
                  setComposeDefaults({ to: "", subject: "", message: "" })
                  setComposeOpen(true)
                }}
                className="w-full justify-start"
                size="sm"
                variant={composeOpen ? "default" : "ghost"}
              >
                <Pencil className="mr-2 h-4 w-4" />
                Nouveau message
              </Button>
            ) : (
              <Button
                onClick={() => {
                  setComposeMode("new")
                  setComposeDefaults({ to: "", subject: "", message: "" })
                  setComposeOpen(true)
                }}
                size="icon"
                className="h-9 w-9"
                variant={composeOpen ? "default" : "ghost"}
              >
                <Pencil className="h-4 w-4" />
              </Button>
            )}
          </div>
          <Separator />
            <Nav
              isCollapsed={isCollapsed}
              activeFolder={composeOpen ? "" : activeFolder}
              onFolderChange={(folder) => {
                setActiveFolder(folder)
                setComposeOpen(false)
              }}
              links={[
                {
                  title: "Boîte de réception",
                  label: mails.filter((m) => m.folder === "inbox").length.toString(),
                  icon: Inbox,
                  variant: "ghost",
                  folder: "inbox",
                },
                {
                  title: "Brouillons",
                  label: mails.filter((m) => m.folder === "drafts").length.toString(),
                  icon: File,
                  variant: "ghost",
                  folder: "drafts",
                },
                {
                  title: "Envoyés",
                  label: mails.filter((m) => m.folder === "sent").length.toString(),
                  icon: Send,
                  variant: "ghost",
                  folder: "sent",
                },
                {
                  title: "Indésirables",
                  label: mails.filter((m) => m.folder === "junk").length.toString(),
                  icon: ArchiveX,
                  variant: "ghost",
                  folder: "junk",
                },
                {
                  title: "Corbeille",
                  label: mails.filter((m) => m.folder === "trash").length.toString(),
                  icon: Trash2,
                  variant: "ghost",
                  folder: "trash",
                },
                {
                  title: "Archives",
                  label: mails.filter((m) => m.folder === "archive").length.toString(),
                  icon: Archive,
                  variant: "ghost",
                  folder: "archive",
                },
              ]}
            />
          <Separator />
            <Nav
              isCollapsed={isCollapsed}
              activeFolder={composeOpen ? "" : activeFolder}
              onFolderChange={(folder) => {
                setActiveFolder(folder)
                setComposeOpen(false)
              }}
              links={[
                {
                  title: "Réseaux sociaux",
                  label: "",
                  icon: Users2,
                  variant: "ghost",
                  folder: "social",
                },
                {
                  title: "Mises à jour",
                  label: "",
                  icon: MessagesSquare,
                  variant: "ghost",
                  folder: "updates",
                },
                {
                  title: "Forums",
                  label: "",
                  icon: MessagesSquare,
                  variant: "ghost",
                  folder: "forums",
                },
                {
                  title: "Achats",
                  label: "",
                  icon: ShoppingCart,
                  variant: "ghost",
                  folder: "shopping",
                },
                {
                  title: "Promotions",
                  label: "",
                  icon: Archive,
                  variant: "ghost",
                  folder: "promotions",
                },
              ]}
            />
        </ResizablePanel>
        <ResizableHandle withHandle />
        
        {/* Mail List */}
        {!composeOpen && (
          <>
            <ResizablePanel defaultSize={defaultLayout[1]} minSize={30}>
              <Tabs defaultValue="all" className="flex flex-col h-full">
                <div className="flex items-center px-4 py-2">
                  <h1 className="text-base font-semibold">{getFolderTitle(activeFolder)}</h1>
                  <TabsList className="ml-auto">
                    <TabsTrigger
                      value="all"
                      className="text-zinc-600 dark:text-zinc-200"
                    >
                      Tous les messages
                    </TabsTrigger>
                    <TabsTrigger
                      value="unread"
                      className="text-zinc-600 dark:text-zinc-200"
                    >
                      Non lus
                    </TabsTrigger>
                  </TabsList>
                </div>
                <Separator />
                <div className="bg-background/95 p-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                  <form>
                    <div className="relative">
                      <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Rechercher..."
                        className="pl-8"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </form>
                </div>
                <Separator />
                <TabsContent value="all" className="m-0">
                  <MailList
                    items={filteredMails}
                    selectedMailId={selectedMail?.id}
                    onSelectMail={setSelectedMail}
                  />
                </TabsContent>
                <TabsContent value="unread" className="m-0">
                  <MailList
                    items={filteredMails.filter((item) => !item.read)}
                    selectedMailId={selectedMail?.id}
                    onSelectMail={setSelectedMail}
                  />
                </TabsContent>
              </Tabs>
            </ResizablePanel>
            <ResizableHandle withHandle />
          </>
        )}
        
        {/* Mail Display */}
        <ResizablePanel defaultSize={defaultLayout[2]}>
          {composeOpen ? (
            <ComposeView
              mode={composeMode}
              defaultTo={composeDefaults.to}
              defaultSubject={composeDefaults.subject}
              defaultMessage={composeDefaults.message}
              onSend={(mailData) => {
                sendMail(mailData)
                setComposeOpen(false)
              }}
              onClose={() => setComposeOpen(false)}
            />
          ) : (
            <MailDisplay
              mail={selectedMail}
              onToggleRead={toggleRead}
              onArchive={archiveMail}
              onDelete={deleteMail}
              onMoveToJunk={moveToJunk}
              onSendReply={sendReply}
              onReply={(mail) => {
                setComposeMode("reply")
                setComposeDefaults({
                  to: mail.email,
                  subject: `Re: ${mail.subject}`,
                  message: `\n\n--- Message original ---\nDe: ${mail.name} <${mail.email}>\nDate: ${new Date(mail.date).toLocaleDateString("fr-FR")}\nObjet: ${mail.subject}\n\n${mail.text}`,
                })
                setComposeOpen(true)
              }}
              onReplyAll={(mail) => {
                setComposeMode("reply")
                setComposeDefaults({
                  to: mail.email,
                  subject: `Re: ${mail.subject}`,
                  message: `\n\n--- Message original ---\nDe: ${mail.name} <${mail.email}>\nDate: ${new Date(mail.date).toLocaleDateString("fr-FR")}\nObjet: ${mail.subject}\n\n${mail.text}`,
                })
                setComposeOpen(true)
              }}
              onForward={(mail) => {
                setComposeMode("forward")
                setComposeDefaults({
                  to: "",
                  subject: `Fwd: ${mail.subject}`,
                  message: `\n\n--- Message transféré ---\nDe: ${mail.name} <${mail.email}>\nDate: ${new Date(mail.date).toLocaleDateString("fr-FR")}\nObjet: ${mail.subject}\n\n${mail.text}`,
                })
                setComposeOpen(true)
              }}
            />
          )}
        </ResizablePanel>
      </ResizablePanelGroup>
    </TooltipProvider>
  )
}


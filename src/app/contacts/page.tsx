"use client"

import { MainLayout } from "@/components/layout/main-layout"
import { useState } from "react"
import { 
  Users, 
  Search, 
  Plus, 
  Mail, 
  Phone, 
  MapPin, 
  Building2,
  Star,
  MoreVertical,
  Edit,
  Trash2,
  Clock,
  Inbox,
  Send,
  ArrowRight,
  X
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { mails as allMails } from "@/lib/data"
import { cn } from "@/lib/utils"

interface Contact {
  id: string
  name: string
  email: string
  phone?: string
  company?: string
  location?: string
  avatar?: string
  favorite: boolean
  tags: string[]
}

const mockContacts: Contact[] = [
  {
    id: "1",
    name: "William Smith",
    email: "williamsmith@example.com",
    phone: "+33 6 12 34 56 78",
    company: "TechCorp",
    location: "Paris, France",
    favorite: true,
    tags: ["Travail", "Important"]
  },
  {
    id: "2",
    name: "Alice Smith",
    email: "alicesmith@example.com",
    phone: "+33 6 23 45 67 89",
    company: "DesignCo",
    location: "Lyon, France",
    favorite: false,
    tags: ["Client"]
  },
  {
    id: "3",
    name: "Bob Johnson",
    email: "bobjohnson@example.com",
    phone: "+33 6 34 56 78 90",
    company: "MediaGroup",
    location: "Marseille, France",
    favorite: true,
    tags: ["Partenaire"]
  },
  {
    id: "4",
    name: "Emily Davis",
    email: "emilydavis@example.com",
    phone: "+33 6 45 67 89 01",
    company: "Financial Services",
    location: "Toulouse, France",
    favorite: false,
    tags: ["Travail"]
  },
  {
    id: "5",
    name: "Sarah Brown",
    email: "sarahbrown@example.com",
    phone: "+33 6 56 78 90 12",
    company: "Consulting Group",
    location: "Nice, France",
    favorite: true,
    tags: ["Travail"]
  },
  {
    id: "6",
    name: "David Lee",
    email: "davidlee@example.com",
    phone: "+33 6 67 89 01 23",
    company: "Innovation Labs",
    location: "Bordeaux, France",
    favorite: false,
    tags: ["Partenaire"]
  },
]

export default function ContactsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedContact, setSelectedContact] = useState<Contact | null>(mockContacts[0])
  const [selectedMail, setSelectedMail] = useState<typeof allMails[0] | null>(null)
  const [contacts, setContacts] = useState<Contact[]>(mockContacts)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newContact, setNewContact] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    location: "",
    tags: [] as string[],
  })

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.company?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Récupérer les emails associés au contact sélectionné
  const getContactEmails = (contactEmail: string) => {
    return allMails.filter(mail => 
      mail.email.toLowerCase() === contactEmail.toLowerCase()
    ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }

  // Compter les emails pour chaque contact
  const getContactEmailCount = (contactEmail: string) => {
    return allMails.filter(mail => 
      mail.email.toLowerCase() === contactEmail.toLowerCase()
    ).length
  }

  const contactEmails = selectedContact ? getContactEmails(selectedContact.email) : []

  const handleAddContact = () => {
    if (newContact.name && newContact.email) {
      const contact: Contact = {
        id: Date.now().toString(),
        name: newContact.name,
        email: newContact.email,
        phone: newContact.phone || undefined,
        company: newContact.company || undefined,
        location: newContact.location || undefined,
        favorite: false,
        tags: newContact.tags,
      }
      setContacts([...contacts, contact])
      setIsAddDialogOpen(false)
      setNewContact({
        name: "",
        email: "",
        phone: "",
        company: "",
        location: "",
        tags: [],
      })
      setSelectedContact(contact)
    }
  }

  return (
    <MainLayout>
      <div className="flex h-full">
        {/* Liste des contacts */}
        <div className="w-80 border-r flex flex-col">
          <div className="p-4 border-b">
            <div className="flex items-center justify-between mb-3">
              <h1 className="text-lg font-semibold">Contacts</h1>
              <Button size="sm" className="h-8" onClick={() => setIsAddDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-1.5" />
                Nouveau
              </Button>
            </div>
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher un contact..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-2">
              {filteredContacts.map((contact) => {
                const emailCount = getContactEmailCount(contact.email)
                return (
                  <button
                    key={contact.id}
                    onClick={() => {
                      setSelectedContact(contact)
                      setSelectedMail(null)
                    }}
                    className={`w-full text-left p-3 rounded-lg mb-1 hover:bg-accent transition-colors ${
                      selectedContact?.id === contact.id ? "bg-accent" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={contact.avatar} />
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {contact.name.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-sm truncate">{contact.name}</p>
                          {contact.favorite && (
                            <Star className="h-3.5 w-3.5 fill-yellow-500 text-yellow-500" />
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <p className="text-xs text-muted-foreground truncate">{contact.email}</p>
                          {emailCount > 0 && (
                            <Badge variant="secondary" className="h-4 px-1.5 text-[10px]">
                              {emailCount}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </ScrollArea>
        </div>

        {/* Détails du contact */}
        <div className="flex-1 flex flex-col">
          {selectedContact ? (
            <>
              <div className="p-6 border-b">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={selectedContact.avatar} />
                      <AvatarFallback className="bg-primary/10 text-primary text-xl">
                        {selectedContact.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h2 className="text-2xl font-semibold">{selectedContact.name}</h2>
                        {selectedContact.favorite && (
                          <Star className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                        )}
                      </div>
                      {selectedContact.company && (
                        <p className="text-sm text-muted-foreground">{selectedContact.company}</p>
                      )}
                      <div className="flex gap-2 mt-2">
                        {selectedContact.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Edit className="h-4 w-4 mr-2" />
                        Modifier
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Supprimer
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>

              <Tabs defaultValue="info" className="flex-1 flex flex-col">
                <div className="border-b px-6">
                  <TabsList>
                    <TabsTrigger value="info">Informations</TabsTrigger>
                    <TabsTrigger value="emails" className="gap-2">
                      Emails
                      <Badge variant="secondary" className="h-5 px-2">
                        {contactEmails.length}
                      </Badge>
                    </TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="info" className="flex-1 m-0">
                  <ScrollArea className="h-full">
                    <div className="p-6">
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-sm font-semibold text-muted-foreground mb-4">
                            INFORMATIONS DE CONTACT
                          </h3>
                          <div className="space-y-3">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                <Mail className="h-4 w-4 text-primary" />
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground">Email</p>
                                <p className="text-sm font-medium">{selectedContact.email}</p>
                              </div>
                            </div>
                            {selectedContact.phone && (
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                  <Phone className="h-4 w-4 text-primary" />
                                </div>
                                <div>
                                  <p className="text-xs text-muted-foreground">Téléphone</p>
                                  <p className="text-sm font-medium">{selectedContact.phone}</p>
                                </div>
                              </div>
                            )}
                            {selectedContact.location && (
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                  <MapPin className="h-4 w-4 text-primary" />
                                </div>
                                <div>
                                  <p className="text-xs text-muted-foreground">Localisation</p>
                                  <p className="text-sm font-medium">{selectedContact.location}</p>
                                </div>
                              </div>
                            )}
                            {selectedContact.company && (
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                  <Building2 className="h-4 w-4 text-primary" />
                                </div>
                                <div>
                                  <p className="text-xs text-muted-foreground">Entreprise</p>
                                  <p className="text-sm font-medium">{selectedContact.company}</p>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        <Separator />

                        <div>
                          <h3 className="text-sm font-semibold text-muted-foreground mb-4">
                            ACTIONS RAPIDES
                          </h3>
                          <div className="flex gap-2">
                            <Button variant="outline" className="flex-1">
                              <Mail className="h-4 w-4 mr-2" />
                              Envoyer un email
                            </Button>
                            <Button variant="outline" className="flex-1">
                              <Phone className="h-4 w-4 mr-2" />
                              Appeler
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </ScrollArea>
                </TabsContent>

                <TabsContent value="emails" className="flex-1 m-0 flex flex-col">
                  {selectedMail ? (
                    // Affichage du détail d'un email
                    <>
                      <div className="p-4 border-b flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedMail(null)}
                        >
                          <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
                          Retour
                        </Button>
                      </div>
                      <ScrollArea className="flex-1">
                        <div className="p-6">
                          <div className="space-y-4">
                            <div>
                              <h2 className="text-2xl font-semibold mb-4">{selectedMail.subject}</h2>
                              
                              <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                                <Avatar className="h-10 w-10">
                                  <AvatarFallback className="bg-primary/10 text-primary">
                                    {selectedMail.name.split(" ").map(n => n[0]).join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-start justify-between gap-2 mb-1">
                                    <div>
                                      <p className="font-semibold">{selectedMail.name}</p>
                                      <p className="text-sm text-muted-foreground">{selectedMail.email}</p>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                      {selectedMail.folder === "sent" ? (
                                        <Send className="h-3.5 w-3.5" />
                                      ) : (
                                        <Inbox className="h-3.5 w-3.5" />
                                      )}
                                      <span>
                                        {new Date(selectedMail.date).toLocaleDateString("fr-FR", {
                                          day: "numeric",
                                          month: "long",
                                          year: "numeric",
                                          hour: "2-digit",
                                          minute: "2-digit"
                                        })}
                                      </span>
                                    </div>
                                  </div>
                                  {selectedMail.labels && selectedMail.labels.length > 0 && (
                                    <div className="flex gap-1 mt-2 flex-wrap">
                                      {selectedMail.labels.map((label) => (
                                        <Badge key={label} variant="secondary" className="text-xs">
                                          {label}
                                        </Badge>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>

                            <Separator />

                            <div className="prose prose-sm max-w-none">
                              <p className="whitespace-pre-wrap text-sm leading-relaxed">
                                {selectedMail.text}
                              </p>
                            </div>
                          </div>
                        </div>
                      </ScrollArea>
                    </>
                  ) : (
                    // Liste des emails
                    <ScrollArea className="flex-1">
                      <div className="p-6">
                        {contactEmails.length > 0 ? (
                          <div className="space-y-3">
                            {contactEmails.map((mail) => (
                              <div
                                key={mail.id}
                                onClick={() => setSelectedMail(mail)}
                                className={cn(
                                  "p-4 rounded-lg border hover:bg-accent/50 transition-colors cursor-pointer",
                                  !mail.read && "bg-accent/20"
                                )}
                              >
                                <div className="flex items-start justify-between gap-3 mb-2">
                                  <div className="flex items-center gap-2 flex-1 min-w-0">
                                    <Avatar className="h-8 w-8 flex-shrink-0">
                                      <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                        {mail.name.split(" ").map(n => n[0]).join("")}
                                      </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center gap-2">
                                        <p className={cn(
                                          "text-sm truncate",
                                          !mail.read && "font-semibold"
                                        )}>
                                          {mail.name}
                                        </p>
                                        {!mail.read && (
                                          <Badge variant="default" className="h-4 px-1.5 text-[10px]">
                                            Nouveau
                                          </Badge>
                                        )}
                                      </div>
                                      <p className="text-xs text-muted-foreground truncate">
                                        {mail.email}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2 flex-shrink-0">
                                    {mail.folder === "sent" ? (
                                      <Send className="h-3.5 w-3.5 text-muted-foreground" />
                                    ) : (
                                      <Inbox className="h-3.5 w-3.5 text-muted-foreground" />
                                    )}
                                    <span className="text-xs text-muted-foreground">
                                      {new Date(mail.date).toLocaleDateString("fr-FR", {
                                        day: "numeric",
                                        month: "short",
                                        year: new Date(mail.date).getFullYear() !== new Date().getFullYear() ? "numeric" : undefined
                                      })}
                                    </span>
                                  </div>
                                </div>
                                
                                <h4 className={cn(
                                  "text-sm mb-2 truncate",
                                  !mail.read && "font-semibold"
                                )}>
                                  {mail.subject}
                                </h4>
                                
                                <p className="text-xs text-muted-foreground line-clamp-2">
                                  {mail.text}
                                </p>

                                {mail.labels && mail.labels.length > 0 && (
                                  <div className="flex gap-1 mt-3 flex-wrap">
                                    {mail.labels.slice(0, 3).map((label) => (
                                      <Badge key={label} variant="outline" className="text-[10px] h-4 px-1.5">
                                        {label}
                                      </Badge>
                                    ))}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-12">
                            <Mail className="h-12 w-12 text-muted-foreground mb-3 mx-auto" />
                            <h3 className="text-lg font-semibold mb-2">Aucun email</h3>
                            <p className="text-sm text-muted-foreground mb-4">
                              Aucun email échangé avec ce contact
                            </p>
                            <Button>
                              <Mail className="h-4 w-4 mr-2" />
                              Envoyer un email
                            </Button>
                          </div>
                        )}
                      </div>
                    </ScrollArea>
                  )}
                </TabsContent>
              </Tabs>
            </>
          ) : (
            <div className="flex h-full items-center justify-center p-8">
              <div className="text-center">
                <Users className="h-12 w-12 text-muted-foreground mb-3 mx-auto" />
                <h3 className="text-lg font-semibold mb-2">Aucun contact sélectionné</h3>
        <p className="text-sm text-muted-foreground">
                  Sélectionnez un contact pour voir ses détails
        </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modale d'ajout de contact */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Ajouter un nouveau contact</DialogTitle>
            <DialogDescription>
              Remplissez les informations du contact. Les champs avec * sont obligatoires.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">
                Nom complet <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={newContact.name}
                onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">
                Email <span className="text-destructive">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="john.doe@example.com"
                value={newContact.email}
                onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Téléphone</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+33 6 12 34 56 78"
                value={newContact.phone}
                onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="company">Entreprise</Label>
              <Input
                id="company"
                placeholder="Acme Inc."
                value={newContact.company}
                onChange={(e) => setNewContact({ ...newContact, company: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="location">Localisation</Label>
              <Input
                id="location"
                placeholder="Paris, France"
                value={newContact.location}
                onChange={(e) => setNewContact({ ...newContact, location: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsAddDialogOpen(false)
                setNewContact({
                  name: "",
                  email: "",
                  phone: "",
                  company: "",
                  location: "",
                  tags: [],
                })
              }}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              onClick={handleAddContact}
              disabled={!newContact.name || !newContact.email}
            >
              Ajouter le contact
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MainLayout>
  )
}


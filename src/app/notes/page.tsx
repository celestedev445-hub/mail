"use client"

import { MainLayout } from "@/components/layout/main-layout"
import { useState } from "react"
import { 
  StickyNote,
  Plus,
  Search,
  MoreVertical,
  Trash2,
  Pin,
  Edit,
  Clock,
  Tag
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

interface Note {
  id: string
  title: string
  content: string
  color: string
  pinned: boolean
  tags: string[]
  createdAt: Date
  updatedAt: Date
}

const noteColors = [
  { name: "Défaut", value: "bg-background" },
  { name: "Bleu", value: "bg-blue-50 dark:bg-blue-950/20" },
  { name: "Vert", value: "bg-green-50 dark:bg-green-950/20" },
  { name: "Jaune", value: "bg-yellow-50 dark:bg-yellow-950/20" },
  { name: "Rose", value: "bg-pink-50 dark:bg-pink-950/20" },
  { name: "Violet", value: "bg-purple-50 dark:bg-purple-950/20" },
]

const mockNotes: Note[] = [
  {
    id: "1",
    title: "Idées de projet",
    content: "- Créer une application de gestion de tâches\n- Intégrer l'IA pour la priorisation\n- Ajouter des rappels intelligents\n- Collaboration en temps réel",
    color: "bg-blue-50 dark:bg-blue-950/20",
    pinned: true,
    tags: ["Projet", "Important"],
    createdAt: new Date(2025, 11, 5),
    updatedAt: new Date(2025, 11, 10)
  },
  {
    id: "2",
    title: "Liste de courses",
    content: "Lait\nPain\nFromage\nFruits\nLégumes\nYaourts",
    color: "bg-green-50 dark:bg-green-950/20",
    pinned: false,
    tags: ["Personnel"],
    createdAt: new Date(2025, 11, 8),
    updatedAt: new Date(2025, 11, 9)
  },
  {
    id: "3",
    title: "Réunion client",
    content: "Points à discuter:\n1. Budget du projet\n2. Timeline de livraison\n3. Ressources nécessaires\n4. Prochaines étapes",
    color: "bg-yellow-50 dark:bg-yellow-950/20",
    pinned: true,
    tags: ["Travail", "Réunion"],
    createdAt: new Date(2025, 11, 9),
    updatedAt: new Date(2025, 11, 10)
  },
  {
    id: "4",
    title: "Citations inspirantes",
    content: '"Le succès est la somme de petits efforts répétés jour après jour." - Robert Collier\n\n"La seule façon de faire du bon travail est d\'aimer ce que vous faites." - Steve Jobs',
    color: "bg-pink-50 dark:bg-pink-950/20",
    pinned: false,
    tags: ["Personnel", "Inspiration"],
    createdAt: new Date(2025, 11, 3),
    updatedAt: new Date(2025, 11, 3)
  },
  {
    id: "5",
    title: "Code snippets",
    content: "// React hook personnalisé\nfunction useDebounce(value, delay) {\n  const [debouncedValue, setDebouncedValue] = useState(value);\n  \n  useEffect(() => {\n    const handler = setTimeout(() => {\n      setDebouncedValue(value);\n    }, delay);\n    \n    return () => clearTimeout(handler);\n  }, [value, delay]);\n  \n  return debouncedValue;\n}",
    color: "bg-purple-50 dark:bg-purple-950/20",
    pinned: false,
    tags: ["Dev", "React"],
    createdAt: new Date(2025, 11, 7),
    updatedAt: new Date(2025, 11, 7)
  },
]

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>(mockNotes)
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [isEditing, setIsEditing] = useState(false)

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const pinnedNotes = filteredNotes.filter(note => note.pinned)
  const unpinnedNotes = filteredNotes.filter(note => !note.pinned)

  const createNewNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: "Nouvelle note",
      content: "",
      color: "bg-background",
      pinned: false,
      tags: [],
      createdAt: new Date(),
      updatedAt: new Date()
    }
    setNotes([newNote, ...notes])
    setSelectedNote(newNote)
    setIsEditing(true)
  }

  const togglePin = (noteId: string) => {
    setNotes(notes.map(note =>
      note.id === noteId ? { ...note, pinned: !note.pinned } : note
    ))
    if (selectedNote?.id === noteId) {
      setSelectedNote({ ...selectedNote, pinned: !selectedNote.pinned })
    }
  }

  const deleteNote = (noteId: string) => {
    setNotes(notes.filter(note => note.id !== noteId))
    if (selectedNote?.id === noteId) {
      setSelectedNote(null)
    }
  }

  const updateNote = (updates: Partial<Note>) => {
    if (!selectedNote) return
    
    const updatedNote = { ...selectedNote, ...updates, updatedAt: new Date() }
    setNotes(notes.map(note => note.id === selectedNote.id ? updatedNote : note))
    setSelectedNote(updatedNote)
  }

  return (
    <MainLayout>
      <div className="flex h-full">
        {/* Liste des notes */}
        <div className="w-80 border-r flex flex-col">
          <div className="p-4 border-b">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-lg font-semibold">Notes</h1>
              <Button size="sm" className="h-8" onClick={createNewNote}>
                <Plus className="h-4 w-4 mr-1" />
                Nouveau
              </Button>
            </div>
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-3">
              {pinnedNotes.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-xs font-semibold text-muted-foreground mb-2 px-2">
                    ÉPINGLÉES
                  </h3>
                  <div className="space-y-2">
                    {pinnedNotes.map((note) => (
                      <button
                        key={note.id}
                        onClick={() => {
                          setSelectedNote(note)
                          setIsEditing(false)
                        }}
                        className={cn(
                          "w-full text-left p-3 rounded-lg border transition-colors",
                          note.color,
                          selectedNote?.id === note.id ? "ring-2 ring-primary" : ""
                        )}
                      >
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="font-medium text-sm truncate">{note.title}</h3>
                          <Pin className="h-3 w-3 text-primary flex-shrink-0" />
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {note.content}
                        </p>
                        {note.tags.length > 0 && (
                          <div className="flex gap-1 mt-2 flex-wrap">
                            {note.tags.slice(0, 2).map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-[10px] h-4 px-1">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {unpinnedNotes.length > 0 && (
                <div>
                  {pinnedNotes.length > 0 && (
                    <h3 className="text-xs font-semibold text-muted-foreground mb-2 px-2">
                      AUTRES
                    </h3>
                  )}
                  <div className="space-y-2">
                    {unpinnedNotes.map((note) => (
                      <button
                        key={note.id}
                        onClick={() => {
                          setSelectedNote(note)
                          setIsEditing(false)
                        }}
                        className={cn(
                          "w-full text-left p-3 rounded-lg border transition-colors",
                          note.color,
                          selectedNote?.id === note.id ? "ring-2 ring-primary" : ""
                        )}
                      >
                        <h3 className="font-medium text-sm truncate mb-1">{note.title}</h3>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {note.content}
                        </p>
                        {note.tags.length > 0 && (
                          <div className="flex gap-1 mt-2 flex-wrap">
                            {note.tags.slice(0, 2).map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-[10px] h-4 px-1">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {filteredNotes.length === 0 && (
                <div className="text-center py-8">
                  <StickyNote className="h-12 w-12 text-muted-foreground mb-3 mx-auto" />
                  <p className="text-sm text-muted-foreground">
                    {searchQuery ? "Aucune note trouvée" : "Aucune note"}
                  </p>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>

        {/* Contenu de la note */}
        <div className="flex-1 flex flex-col">
          {selectedNote ? (
            <>
              <div className="p-4 border-b flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => togglePin(selectedNote.id)}
                  >
                    <Pin className={cn(
                      "h-4 w-4",
                      selectedNote.pinned && "text-primary"
                    )} />
                  </Button>
                  <Button
                    variant={isEditing ? "default" : "ghost"}
                    size="icon"
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      className="text-destructive"
                      onClick={() => deleteNote(selectedNote.id)}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Supprimer
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <ScrollArea className="flex-1">
                <div className={cn("p-6", selectedNote.color)}>
                  {isEditing ? (
                    <div className="space-y-4">
                      <Input
                        value={selectedNote.title}
                        onChange={(e) => updateNote({ title: e.target.value })}
                        className="text-2xl font-semibold border-0 bg-transparent px-0 focus-visible:ring-0"
                        placeholder="Titre de la note"
                      />
                      <Textarea
                        value={selectedNote.content}
                        onChange={(e) => updateNote({ content: e.target.value })}
                        className="min-h-[400px] border-0 bg-transparent px-0 focus-visible:ring-0 resize-none"
                        placeholder="Contenu de la note..."
                      />
                      
                      <div className="pt-4 border-t">
                        <h4 className="text-sm font-semibold mb-3">Couleur</h4>
                        <div className="flex gap-2 flex-wrap">
                          {noteColors.map((color) => (
                            <button
                              key={color.value}
                              onClick={() => updateNote({ color: color.value })}
                              className={cn(
                                "h-8 w-8 rounded-full border-2 transition-transform hover:scale-110",
                                color.value,
                                selectedNote.color === color.value ? "border-primary ring-2 ring-primary ring-offset-2" : "border-border"
                              )}
                              title={color.name}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h2 className="text-2xl font-semibold mb-4">{selectedNote.title}</h2>
                      <div className="prose prose-sm max-w-none">
                        <pre className="whitespace-pre-wrap font-sans text-sm">
                          {selectedNote.content}
                        </pre>
                      </div>
                      
                      {selectedNote.tags.length > 0 && (
                        <div className="mt-6 pt-4 border-t">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Tag className="h-4 w-4 text-muted-foreground" />
                            {selectedNote.tags.map((tag) => (
                              <Badge key={tag} variant="secondary">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="mt-6 pt-4 border-t">
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Créée le {selectedNote.createdAt.toLocaleDateString("fr-FR")}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Modifiée le {selectedNote.updatedAt.toLocaleDateString("fr-FR")}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </>
          ) : (
            <div className="flex h-full items-center justify-center p-8">
              <div className="text-center">
                <StickyNote className="h-12 w-12 text-muted-foreground mb-3 mx-auto" />
                <h3 className="text-lg font-semibold mb-2">Aucune note sélectionnée</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Sélectionnez une note ou créez-en une nouvelle
                </p>
                <Button onClick={createNewNote}>
                  <Plus className="h-4 w-4 mr-2" />
                  Créer une note
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  )
}


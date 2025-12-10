"use client"

import { MainLayout } from "@/components/layout/main-layout"
import * as React from "react"
import {
  ChevronDown,
  CheckCircle2,
  XCircle,
  Clock,
  MoreHorizontal,
  Plus,
  Timer,
  X,
  Trash2,
  Edit,
  Copy,
  Star,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

export interface Task {
  id: string
  code: string
  title: string
  description?: string
  status: "todo" | "in-progress" | "done" | "canceled" | "backlog"
  label: "email" | "meeting" | "call" | "project"
  priority: "low" | "medium" | "high"
}

const initialTasks: Task[] = [
  {
    id: "TASK-8782",
    code: "TASK-8782",
    title: "Répondre aux emails urgents des clients",
    description: "Traiter les demandes de support prioritaires",
    status: "in-progress",
    label: "email",
    priority: "high",
  },
  {
    id: "TASK-7878",
    code: "TASK-7878",
    title: "Préparer la présentation pour la réunion client",
    description: "Créer les slides et préparer la démo",
    status: "todo",
    label: "meeting",
    priority: "high",
  },
  {
    id: "TASK-7839",
    code: "TASK-7839",
    title: "Appeler le fournisseur pour le devis",
    status: "todo",
    label: "call",
    priority: "medium",
  },
  {
    id: "TASK-5562",
    code: "TASK-5562",
    title: "Réviser le budget du projet Q1",
    description: "Analyser les dépenses et ajuster les prévisions",
    status: "backlog",
    label: "project",
    priority: "medium",
  },
  {
    id: "TASK-8686",
    code: "TASK-8686",
    title: "Organiser la réunion d'équipe hebdomadaire",
    status: "canceled",
    label: "meeting",
    priority: "low",
  },
  {
    id: "TASK-1280",
    code: "TASK-1280",
    title: "Envoyer le rapport mensuel à la direction",
    status: "done",
    label: "email",
    priority: "high",
  },
  {
    id: "TASK-7262",
    code: "TASK-7262",
    title: "Finaliser la documentation du projet",
    description: "Compléter le guide utilisateur et les spécifications techniques",
    status: "done",
    label: "project",
    priority: "medium",
  },
  {
    id: "TASK-1138",
    code: "TASK-1138",
    title: "Suivre avec le service comptabilité",
    status: "in-progress",
    label: "call",
    priority: "medium",
  },
  {
    id: "TASK-7184",
    code: "TASK-7184",
    title: "Planifier les vacances d'été de l'équipe",
    status: "backlog",
    label: "project",
    priority: "low",
  },
  {
    id: "TASK-5160",
    code: "TASK-5160",
    title: "Réviser les contrats des nouveaux clients",
    description: "Vérifier les termes et conditions avant signature",
    status: "in-progress",
    label: "project",
    priority: "high",
  },
]

const statusConfig = {
  backlog: { label: "En attente", icon: Timer, color: "text-muted-foreground" },
  todo: { label: "À faire", icon: Clock, color: "text-blue-500" },
  "in-progress": { label: "En cours", icon: Clock, color: "text-yellow-500" },
  done: { label: "Terminé", icon: CheckCircle2, color: "text-green-500" },
  canceled: { label: "Annulé", icon: XCircle, color: "text-red-500" },
}

const priorityConfig = {
  low: { label: "Basse", color: "text-blue-500" },
  medium: { label: "Moyenne", color: "text-orange-500" },
  high: { label: "Haute", color: "text-red-500" },
}

const labelConfig = {
  email: { label: "Email", variant: "default" as const },
  meeting: { label: "Réunion", variant: "secondary" as const },
  call: { label: "Appel", variant: "outline" as const },
  project: { label: "Projet", variant: "default" as const },
}

export default function TasksPage() {
  const [tasks, setTasks] = React.useState<Task[]>(initialTasks)
  const [selectedRows, setSelectedRows] = React.useState<string[]>([])
  const [searchQuery, setSearchQuery] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState<string[]>([])
  const [priorityFilter, setPriorityFilter] = React.useState<string[]>([])
  const [currentPage, setCurrentPage] = React.useState(1)
  const [isAddDialogOpen, setIsAddDialogOpen] = React.useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = React.useState(false)
  const [editingTask, setEditingTask] = React.useState<Task | null>(null)
  const [newTask, setNewTask] = React.useState({
    title: "",
    description: "",
    status: "todo" as Task["status"],
    label: "project" as Task["label"],
    priority: "medium" as Task["priority"],
  })
  const { toast } = useToast()
  const rowsPerPage = 10

  const filteredTasks = React.useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.code.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilter.length === 0 || statusFilter.includes(task.status)
      const matchesPriority = priorityFilter.length === 0 || priorityFilter.includes(task.priority)
      return matchesSearch && matchesStatus && matchesPriority
    })
  }, [tasks, searchQuery, statusFilter, priorityFilter])

  const paginatedTasks = React.useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage
    return filteredTasks.slice(startIndex, startIndex + rowsPerPage)
  }, [filteredTasks, currentPage])

  const totalPages = Math.ceil(filteredTasks.length / rowsPerPage)

  const toggleRow = (taskId: string) => {
    setSelectedRows((prev) =>
      prev.includes(taskId)
        ? prev.filter((id) => id !== taskId)
        : [...prev, taskId]
    )
  }

  const toggleAll = () => {
    if (selectedRows.length === paginatedTasks.length) {
      setSelectedRows([])
    } else {
      setSelectedRows(paginatedTasks.map((task) => task.id))
    }
  }

  const handleAddTask = () => {
    if (newTask.title) {
      const task: Task = {
        id: `TASK-${Date.now()}`,
        code: `TASK-${Date.now()}`,
        title: newTask.title,
        description: newTask.description || undefined,
        status: newTask.status,
        label: newTask.label,
        priority: newTask.priority,
      }
      setTasks([task, ...tasks])
      setIsAddDialogOpen(false)
      setNewTask({
        title: "",
        description: "",
        status: "todo",
        label: "project",
        priority: "medium",
      })
      toast({
        title: "Tâche créée",
        description: "La tâche a été ajoutée avec succès.",
      })
    }
  }

  const handleEditTask = () => {
    if (editingTask && editingTask.title) {
      setTasks(tasks.map(t => t.id === editingTask.id ? editingTask : t))
      setIsEditDialogOpen(false)
      setEditingTask(null)
      toast({
        title: "Tâche modifiée",
        description: "Les modifications ont été enregistrées.",
      })
    }
  }

  const handleDeleteTask = (taskId: string) => {
    setTasks(tasks.filter(t => t.id !== taskId))
    setSelectedRows(selectedRows.filter(id => id !== taskId))
    toast({
      title: "Tâche supprimée",
      description: "La tâche a été supprimée avec succès.",
    })
  }

  const handleDeleteSelected = () => {
    setTasks(tasks.filter(t => !selectedRows.includes(t.id)))
    setSelectedRows([])
    toast({
      title: "Tâches supprimées",
      description: `${selectedRows.length} tâche(s) supprimée(s).`,
    })
  }

  const handleDuplicateTask = (task: Task) => {
    const duplicated: Task = {
      ...task,
      id: `TASK-${Date.now()}`,
      code: `TASK-${Date.now()}`,
      title: `${task.title} (copie)`,
    }
    setTasks([duplicated, ...tasks])
    toast({
      title: "Tâche dupliquée",
      description: "Une copie de la tâche a été créée.",
    })
  }

  return (
    <MainLayout>
      <div className="flex h-full flex-col">
        <div className="flex-1 space-y-4 p-8 pt-6">
          <div className="flex items-center justify-between space-y-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Mes tâches</h2>
              <p className="text-muted-foreground">
                Gérez vos tâches et suivez votre productivité
              </p>
            </div>
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Nouvelle tâche
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex flex-1 items-center space-x-2">
              <Input
                placeholder="Rechercher une tâche..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-8 w-[150px] lg:w-[250px]"
              />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="h-8 border-dashed">
                    <Plus className="mr-2 h-4 w-4" />
                    Statut
                    {statusFilter.length > 0 && (
                      <>
                        <Separator orientation="vertical" className="mx-2 h-4" />
                        <Badge
                          variant="secondary"
                          className="rounded-sm px-1 font-normal lg:hidden"
                        >
                          {statusFilter.length}
                        </Badge>
                        <div className="hidden space-x-1 lg:flex">
                          {statusFilter.length > 2 ? (
                            <Badge
                              variant="secondary"
                              className="rounded-sm px-1 font-normal"
                            >
                              {statusFilter.length} sélectionné(s)
                            </Badge>
                          ) : (
                            statusFilter.map((status) => (
                              <Badge
                                variant="secondary"
                                key={status}
                                className="rounded-sm px-1 font-normal"
                              >
                                {statusConfig[status as keyof typeof statusConfig].label}
                              </Badge>
                            ))
                          )}
                        </div>
                      </>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-[200px]">
                  <DropdownMenuLabel>Filtrer par statut</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {Object.entries(statusConfig).map(([key, config]) => (
                    <DropdownMenuCheckboxItem
                      key={key}
                      checked={statusFilter.includes(key)}
                      onCheckedChange={(checked) => {
                        setStatusFilter((prev) =>
                          checked
                            ? [...prev, key]
                            : prev.filter((s) => s !== key)
                        )
                      }}
                    >
                      {config.label}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="h-8 border-dashed">
                    <Plus className="mr-2 h-4 w-4" />
                    Priorité
                    {priorityFilter.length > 0 && (
                      <>
                        <Separator orientation="vertical" className="mx-2 h-4" />
                        <Badge
                          variant="secondary"
                          className="rounded-sm px-1 font-normal lg:hidden"
                        >
                          {priorityFilter.length}
                        </Badge>
                        <div className="hidden space-x-1 lg:flex">
                          {priorityFilter.length > 2 ? (
                            <Badge
                              variant="secondary"
                              className="rounded-sm px-1 font-normal"
                            >
                              {priorityFilter.length} sélectionné(s)
                            </Badge>
                          ) : (
                            priorityFilter.map((priority) => (
                              <Badge
                                variant="secondary"
                                key={priority}
                                className="rounded-sm px-1 font-normal"
                              >
                                {priorityConfig[priority as keyof typeof priorityConfig].label}
                              </Badge>
                            ))
                          )}
                        </div>
                      </>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-[200px]">
                  <DropdownMenuLabel>Filtrer par priorité</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {Object.entries(priorityConfig).map(([key, config]) => (
                    <DropdownMenuCheckboxItem
                      key={key}
                      checked={priorityFilter.includes(key)}
                      onCheckedChange={(checked) => {
                        setPriorityFilter((prev) =>
                          checked
                            ? [...prev, key]
                            : prev.filter((p) => p !== key)
                        )
                      }}
                    >
                      {config.label}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {(statusFilter.length > 0 || priorityFilter.length > 0) && (
                <Button
                  variant="ghost"
                  onClick={() => {
                    setStatusFilter([])
                    setPriorityFilter([])
                  }}
                  className="h-8 px-2 lg:px-3"
                >
                  Réinitialiser
                  <X className="ml-2 h-4 w-4" />
                </Button>
              )}
            </div>

            {selectedRows.length > 0 && (
              <Button
                variant="destructive"
                size="sm"
                onClick={handleDeleteSelected}
                className="h-8"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Supprimer ({selectedRows.length})
              </Button>
            )}
          </div>

          <div className="space-y-4">
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[50px]">
                      <Checkbox
                        checked={
                          paginatedTasks.length > 0 &&
                          selectedRows.length === paginatedTasks.length
                        }
                        onCheckedChange={toggleAll}
                        aria-label="Tout sélectionner"
                      />
                    </TableHead>
                    <TableHead className="w-[100px]">Code</TableHead>
                    <TableHead>Titre</TableHead>
                    <TableHead className="w-[120px]">Statut</TableHead>
                    <TableHead className="w-[120px]">Priorité</TableHead>
                    <TableHead className="w-[70px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedTasks.length > 0 ? (
                    paginatedTasks.map((task) => {
                      const StatusIcon = statusConfig[task.status].icon
                      return (
                        <TableRow
                          key={task.id}
                          data-state={selectedRows.includes(task.id) ? "selected" : undefined}
                        >
                          <TableCell>
                            <Checkbox
                              checked={selectedRows.includes(task.id)}
                              onCheckedChange={() => toggleRow(task.id)}
                              aria-label="Sélectionner la ligne"
                            />
                          </TableCell>
                          <TableCell className="font-medium">{task.code}</TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Badge variant={labelConfig[task.label].variant}>
                                {labelConfig[task.label].label}
                              </Badge>
                              <span className="max-w-[500px] truncate font-medium">
                                {task.title}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex w-[100px] items-center">
                              <StatusIcon
                                className={cn("mr-2 h-4 w-4", statusConfig[task.status].color)}
                              />
                              <span>{statusConfig[task.status].label}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center">
                              <span className={priorityConfig[task.priority].color}>
                                {priorityConfig[task.priority].label}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="ghost"
                                  className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
                                >
                                  <MoreHorizontal className="h-4 w-4" />
                                  <span className="sr-only">Ouvrir le menu</span>
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="w-[160px]">
                                <DropdownMenuItem onClick={() => {
                                  setEditingTask(task)
                                  setIsEditDialogOpen(true)
                                }}>
                                  <Edit className="mr-2 h-4 w-4" />
                                  Modifier
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleDuplicateTask(task)}>
                                  <Copy className="mr-2 h-4 w-4" />
                                  Dupliquer
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem 
                                  className="text-destructive"
                                  onClick={() => handleDeleteTask(task.id)}
                                >
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Supprimer
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      )
                    })
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} className="h-24 text-center">
                        Aucune tâche trouvée.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>

            <div className="flex items-center justify-between px-2">
              <div className="flex-1 text-sm text-muted-foreground">
                {selectedRows.length} sur {filteredTasks.length} ligne(s) sélectionnée(s).
              </div>
              <div className="flex items-center space-x-6 lg:space-x-8">
                <div className="flex items-center space-x-2">
                  <p className="text-sm font-medium">Lignes par page</p>
                  <Button variant="outline" size="sm" className="h-8 w-[70px]">
                    10
                  </Button>
                </div>
                <div className="flex w-[100px] items-center justify-center text-sm font-medium">
                  Page {currentPage} sur {totalPages}
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    className="hidden h-8 w-8 p-0 lg:flex"
                    onClick={() => setCurrentPage(1)}
                    disabled={currentPage === 1}
                  >
                    <span className="sr-only">Aller à la première page</span>
                    <ChevronDown className="h-4 w-4 rotate-90" />
                  </Button>
                  <Button
                    variant="outline"
                    className="h-8 w-8 p-0"
                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                  >
                    <span className="sr-only">Page précédente</span>
                    <ChevronDown className="h-4 w-4 rotate-90" />
                  </Button>
                  <Button
                    variant="outline"
                    className="h-8 w-8 p-0"
                    onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                  >
                    <span className="sr-only">Page suivante</span>
                    <ChevronDown className="h-4 w-4 -rotate-90" />
                  </Button>
                  <Button
                    variant="outline"
                    className="hidden h-8 w-8 p-0 lg:flex"
                    onClick={() => setCurrentPage(totalPages)}
                    disabled={currentPage === totalPages}
                  >
                    <span className="sr-only">Aller à la dernière page</span>
                    <ChevronDown className="h-4 w-4 -rotate-90" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modale d'ajout de tâche */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Créer une nouvelle tâche</DialogTitle>
            <DialogDescription>
              Ajoutez une nouvelle tâche à votre liste. Le champ titre est obligatoire.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">
                Titre <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                placeholder="Ex: Répondre aux emails urgents"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Détails de la tâche..."
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="status">Statut</Label>
                <Select
                  value={newTask.status}
                  onValueChange={(value) => setNewTask({ ...newTask, status: value as Task["status"] })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(statusConfig).map(([key, config]) => (
                      <SelectItem key={key} value={key}>
                        {config.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="priority">Priorité</Label>
                <Select
                  value={newTask.priority}
                  onValueChange={(value) => setNewTask({ ...newTask, priority: value as Task["priority"] })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(priorityConfig).map(([key, config]) => (
                      <SelectItem key={key} value={key}>
                        {config.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="label">Type</Label>
              <Select
                value={newTask.label}
                onValueChange={(value) => setNewTask({ ...newTask, label: value as Task["label"] })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(labelConfig).map(([key, config]) => (
                    <SelectItem key={key} value={key}>
                      {config.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsAddDialogOpen(false)
                setNewTask({
                  title: "",
                  description: "",
                  status: "todo",
                  label: "project",
                  priority: "medium",
                })
              }}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              onClick={handleAddTask}
              disabled={!newTask.title}
            >
              Créer la tâche
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modale de modification de tâche */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Modifier la tâche</DialogTitle>
            <DialogDescription>
              Modifiez les informations de la tâche.
            </DialogDescription>
          </DialogHeader>
          {editingTask && (
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-title">
                  Titre <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="edit-title"
                  value={editingTask.title}
                  onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  value={editingTask.description || ""}
                  onChange={(e) => setEditingTask({ ...editingTask, description: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-status">Statut</Label>
                  <Select
                    value={editingTask.status}
                    onValueChange={(value) => setEditingTask({ ...editingTask, status: value as Task["status"] })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(statusConfig).map(([key, config]) => (
                        <SelectItem key={key} value={key}>
                          {config.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-priority">Priorité</Label>
                  <Select
                    value={editingTask.priority}
                    onValueChange={(value) => setEditingTask({ ...editingTask, priority: value as Task["priority"] })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(priorityConfig).map(([key, config]) => (
                        <SelectItem key={key} value={key}>
                          {config.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-label">Type</Label>
                <Select
                  value={editingTask.label}
                  onValueChange={(value) => setEditingTask({ ...editingTask, label: value as Task["label"] })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(labelConfig).map(([key, config]) => (
                      <SelectItem key={key} value={key}>
                        {config.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsEditDialogOpen(false)
                setEditingTask(null)
              }}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              onClick={handleEditTask}
              disabled={!editingTask?.title}
            >
              Enregistrer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MainLayout>
  )
}

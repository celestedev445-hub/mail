"use client"

import { MainLayout } from "@/components/layout/main-layout"
import { useState } from "react"
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight,
  Plus,
  Clock,
  MapPin,
  Users
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

interface Event {
  id: string
  title: string
  date: Date
  startTime: string
  endTime: string
  location?: string
  attendees?: string[]
  color: string
}

const mockEvents: Event[] = [
  {
    id: "1",
    title: "Réunion d'équipe",
    date: new Date(2025, 11, 10, 10, 0),
    startTime: "10:00",
    endTime: "11:30",
    location: "Salle de conférence A",
    attendees: ["Marie", "Jean", "Sophie"],
    color: "bg-blue-500"
  },
  {
    id: "2",
    title: "Déjeuner client",
    date: new Date(2025, 11, 10, 12, 30),
    startTime: "12:30",
    endTime: "14:00",
    location: "Restaurant Le Gourmet",
    color: "bg-green-500"
  },
  {
    id: "3",
    title: "Présentation projet",
    date: new Date(2025, 11, 12, 14, 0),
    startTime: "14:00",
    endTime: "15:30",
    location: "Salle de conférence B",
    attendees: ["Pierre", "Sophie"],
    color: "bg-purple-500"
  },
  {
    id: "4",
    title: "Call avec partenaires",
    date: new Date(2025, 11, 15, 16, 0),
    startTime: "16:00",
    endTime: "17:00",
    color: "bg-orange-500"
  },
]

const DAYS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"]
const MONTHS = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
]

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 11, 10))
  const [selectedDate, setSelectedDate] = useState(new Date(2025, 11, 10))
  const [events] = useState<Event[]>(mockEvents)

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = (firstDay.getDay() + 6) % 7
    
    return { daysInMonth, startingDayOfWeek }
  }

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate)

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  const getEventsForDate = (date: Date) => {
    return events.filter(event => 
      event.date.getDate() === date.getDate() &&
      event.date.getMonth() === date.getMonth() &&
      event.date.getFullYear() === date.getFullYear()
    )
  }

  const selectedDateEvents = getEventsForDate(selectedDate)

  const isSameDay = (date1: Date, date2: Date) => {
    return date1.getDate() === date2.getDate() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getFullYear() === date2.getFullYear()
  }

  return (
    <MainLayout>
      <div className="flex h-full">
        {/* Calendrier */}
        <div className="flex-1 flex flex-col p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-semibold">
                {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h1>
              <div className="flex gap-1">
                <Button variant="outline" size="icon" onClick={previousMonth}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={nextMonth}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nouvel événement
            </Button>
          </div>

          {/* Grille du calendrier */}
          <div className="flex-1 border rounded-lg overflow-hidden">
            <div className="grid grid-cols-7 border-b bg-muted/50">
              {DAYS.map((day) => (
                <div key={day} className="p-3 text-center text-sm font-semibold">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 flex-1" style={{ gridTemplateRows: "repeat(6, 1fr)" }}>
              {Array.from({ length: startingDayOfWeek }, (_, i) => (
                <div key={`empty-${i}`} className="border-r border-b bg-muted/20" />
              ))}
              {Array.from({ length: daysInMonth }, (_, i) => {
                const day = i + 1
                const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
                const dayEvents = getEventsForDate(date)
                const isSelected = isSameDay(date, selectedDate)
                const isToday = isSameDay(date, new Date(2025, 11, 10))

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDate(date)}
                    className={cn(
                      "border-r border-b p-2 text-left hover:bg-accent/50 transition-colors relative",
                      isSelected && "bg-accent"
                    )}
                  >
                    <div className={cn(
                      "inline-flex items-center justify-center h-6 w-6 rounded-full text-sm",
                      isToday && "bg-primary text-primary-foreground font-semibold"
                    )}>
                      {day}
                    </div>
                    <div className="mt-1 space-y-1">
                      {dayEvents.slice(0, 3).map((event) => (
                        <div
                          key={event.id}
                          className={cn("text-xs px-1 py-0.5 rounded text-white truncate", event.color)}
                        >
                          {event.startTime} {event.title}
                        </div>
                      ))}
                      {dayEvents.length > 3 && (
                        <div className="text-xs text-muted-foreground px-1">
                          +{dayEvents.length - 3} autres
                        </div>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Liste des événements du jour */}
        <div className="w-80 border-l flex flex-col">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold mb-1">
              {selectedDate.getDate()} {MONTHS[selectedDate.getMonth()]}
            </h2>
            <p className="text-sm text-muted-foreground">
              {selectedDateEvents.length} événement{selectedDateEvents.length !== 1 ? "s" : ""}
            </p>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-4">
              {selectedDateEvents.length > 0 ? (
                <div className="space-y-3">
                  {selectedDateEvents.map((event) => (
                    <div
                      key={event.id}
                      className="p-3 rounded-lg border hover:bg-accent transition-colors cursor-pointer"
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn("h-10 w-1 rounded-full", event.color)} />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold mb-2">{event.title}</h3>
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              <span>{event.startTime} - {event.endTime}</span>
                            </div>
                            {event.location && (
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <MapPin className="h-3 w-3" />
                                <span>{event.location}</span>
                              </div>
                            )}
                            {event.attendees && event.attendees.length > 0 && (
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Users className="h-3 w-3" />
                                <span>{event.attendees.join(", ")}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <CalendarIcon className="h-12 w-12 text-muted-foreground mb-3 mx-auto" />
                  <p className="text-sm text-muted-foreground">
                    Aucun événement prévu ce jour
                  </p>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
      </div>
    </MainLayout>
  )
}


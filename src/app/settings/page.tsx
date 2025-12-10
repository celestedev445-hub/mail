"use client"

import { MainLayout } from "@/components/layout/main-layout"
import { useState } from "react"
import { 
  User,
  Bell,
  Lock,
  Palette,
  Globe,
  Mail,
  Smartphone,
  Shield,
  HardDrive,
  LogOut,
  Save,
  ChevronRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

type SettingsCategory = "account" | "notifications" | "security" | "appearance" | "language"

interface SettingsCategoryItem {
  id: SettingsCategory
  label: string
  icon: React.ElementType
}

const categories: SettingsCategoryItem[] = [
  { id: "account", label: "Compte", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Sécurité", icon: Shield },
  { id: "appearance", label: "Apparence", icon: Palette },
  { id: "language", label: "Langue et région", icon: Globe },
]

export default function SettingsPage() {
  const [activeCategory, setActiveCategory] = useState<SettingsCategory>("account")
  const [settings, setSettings] = useState({
    name: "Alicia Koch",
    email: "alicia@example.com",
    phone: "+33 6 12 34 56 78",
    emailNotifications: true,
    pushNotifications: false,
    newsletterNotifications: true,
    twoFactorAuth: false,
    theme: "light",
    language: "fr",
    timezone: "Europe/Paris",
  })

  const updateSetting = (key: string, value: any) => {
    setSettings({ ...settings, [key]: value })
  }

  return (
    <MainLayout>
      <div className="flex h-full">
        {/* Menu latéral */}
        <div className="w-64 border-r flex flex-col">
          <div className="p-4 border-b">
            <h1 className="text-lg font-semibold">Paramètres</h1>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-2">
              {categories.map((category) => {
                const Icon = category.icon
                const isActive = activeCategory === category.id
                
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={cn(
                      "w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors",
                      isActive 
                        ? "bg-primary text-primary-foreground" 
                        : "hover:bg-accent"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4" />
                      <span>{category.label}</span>
                    </div>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )
              })}
            </div>
          </ScrollArea>
          <Separator />
          <div className="p-4">
            <Button variant="destructive" className="w-full">
              <LogOut className="h-4 w-4 mr-2" />
              Déconnexion
            </Button>
          </div>
        </div>

        {/* Contenu des paramètres */}
        <div className="flex-1 flex flex-col">
          <ScrollArea className="flex-1">
            <div className="p-6 max-w-2xl">
              {/* Compte */}
              {activeCategory === "account" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-semibold mb-1">Compte</h2>
                    <p className="text-sm text-muted-foreground">
                      Gérez vos informations personnelles
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src="/avatars/user.png" />
                      <AvatarFallback className="text-2xl">AK</AvatarFallback>
                    </Avatar>
                    <div>
                      <Button variant="outline" size="sm">
                        Changer la photo
                      </Button>
                      <p className="text-xs text-muted-foreground mt-1">
                        JPG, PNG ou GIF. Max 2MB.
                      </p>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nom complet</Label>
                      <Input
                        id="name"
                        value={settings.name}
                        onChange={(e) => updateSetting("name", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Adresse email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={settings.email}
                        onChange={(e) => updateSetting("email", e.target.value)}
                      />
                      <p className="text-xs text-muted-foreground">
                        Votre adresse email principale
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Téléphone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={settings.phone}
                        onChange={(e) => updateSetting("phone", e.target.value)}
                      />
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold">Stockage</h3>
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <HardDrive className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium">Espace utilisé</span>
                        </div>
                        <span className="text-sm text-muted-foreground">2.4 GB / 15 GB</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "16%" }} />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button>
                      <Save className="h-4 w-4 mr-2" />
                      Enregistrer les modifications
                    </Button>
                  </div>
                </div>
              )}

              {/* Notifications */}
              {activeCategory === "notifications" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-semibold mb-1">Notifications</h2>
                    <p className="text-sm text-muted-foreground">
                      Configurez vos préférences de notification
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-start gap-3">
                        <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                        <div>
                          <p className="font-medium">Notifications par email</p>
                          <p className="text-sm text-muted-foreground">
                            Recevez des notifications par email pour les nouveaux messages
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={settings.emailNotifications}
                        onCheckedChange={(checked) => updateSetting("emailNotifications", checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-start gap-3">
                        <Smartphone className="h-5 w-5 text-muted-foreground mt-0.5" />
                        <div>
                          <p className="font-medium">Notifications push</p>
                          <p className="text-sm text-muted-foreground">
                            Recevez des notifications sur votre appareil
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={settings.pushNotifications}
                        onCheckedChange={(checked) => updateSetting("pushNotifications", checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-start gap-3">
                        <Bell className="h-5 w-5 text-muted-foreground mt-0.5" />
                        <div>
                          <p className="font-medium">Newsletter</p>
                          <p className="text-sm text-muted-foreground">
                            Recevez les actualités et mises à jour
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={settings.newsletterNotifications}
                        onCheckedChange={(checked) => updateSetting("newsletterNotifications", checked)}
                      />
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold">Moments de silence</h3>
                    <p className="text-sm text-muted-foreground">
                      Désactivez temporairement toutes les notifications
                    </p>
                    <Select defaultValue="never">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="never">Jamais</SelectItem>
                        <SelectItem value="1h">1 heure</SelectItem>
                        <SelectItem value="4h">4 heures</SelectItem>
                        <SelectItem value="8h">8 heures</SelectItem>
                        <SelectItem value="24h">24 heures</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* Sécurité */}
              {activeCategory === "security" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-semibold mb-1">Sécurité</h2>
                    <p className="text-sm text-muted-foreground">
                      Protégez votre compte
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="current-password">Mot de passe actuel</Label>
                      <Input id="current-password" type="password" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="new-password">Nouveau mot de passe</Label>
                      <Input id="new-password" type="password" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">Confirmer le mot de passe</Label>
                      <Input id="confirm-password" type="password" />
                    </div>

                    <Button variant="outline">
                      <Lock className="h-4 w-4 mr-2" />
                      Changer le mot de passe
                    </Button>
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-start gap-3">
                      <Shield className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium">Authentification à deux facteurs</p>
                          <Badge variant="outline" className="text-xs">
                            Recommandé
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Ajoutez une couche de sécurité supplémentaire
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={settings.twoFactorAuth}
                      onCheckedChange={(checked) => updateSetting("twoFactorAuth", checked)}
                    />
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold">Sessions actives</h3>
                    <div className="space-y-2">
                      <div className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">Windows - Chrome</p>
                            <p className="text-xs text-muted-foreground">Paris, France · Actif maintenant</p>
                          </div>
                          <Badge variant="secondary">Actuelle</Badge>
                        </div>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">iPhone - Safari</p>
                            <p className="text-xs text-muted-foreground">Paris, France · Il y a 2 heures</p>
                          </div>
                          <Button variant="ghost" size="sm">
                            Déconnecter
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Apparence */}
              {activeCategory === "appearance" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-semibold mb-1">Apparence</h2>
                    <p className="text-sm text-muted-foreground">
                      Personnalisez l'interface
                    </p>
                  </div>

                  <div className="space-y-3">
                    <Label>Thème</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {["light", "dark", "system"].map((theme) => (
                        <button
                          key={theme}
                          onClick={() => updateSetting("theme", theme)}
                          className={cn(
                            "p-4 border-2 rounded-lg text-center transition-colors",
                            settings.theme === theme 
                              ? "border-primary bg-primary/5" 
                              : "border-border hover:border-primary/50"
                          )}
                        >
                          <Palette className="h-6 w-6 mx-auto mb-2" />
                          <p className="text-sm font-medium capitalize">
                            {theme === "light" ? "Clair" : theme === "dark" ? "Sombre" : "Système"}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <Label>Taille de police</Label>
                    <Select defaultValue="medium">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="small">Petite</SelectItem>
                        <SelectItem value="medium">Moyenne</SelectItem>
                        <SelectItem value="large">Grande</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label>Densité d'affichage</Label>
                    <Select defaultValue="comfortable">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="compact">Compacte</SelectItem>
                        <SelectItem value="comfortable">Confortable</SelectItem>
                        <SelectItem value="spacious">Spacieuse</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* Langue et région */}
              {activeCategory === "language" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-semibold mb-1">Langue et région</h2>
        <p className="text-sm text-muted-foreground">
                      Configurez votre langue et fuseau horaire
                    </p>
                  </div>

                  <div className="space-y-3">
                    <Label>Langue</Label>
                    <Select
                      value={settings.language}
                      onValueChange={(value) => updateSetting("language", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fr">Français</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Español</SelectItem>
                        <SelectItem value="de">Deutsch</SelectItem>
                        <SelectItem value="it">Italiano</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label>Fuseau horaire</Label>
                    <Select
                      value={settings.timezone}
                      onValueChange={(value) => updateSetting("timezone", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Europe/Paris">(GMT+01:00) Paris</SelectItem>
                        <SelectItem value="Europe/London">(GMT+00:00) Londres</SelectItem>
                        <SelectItem value="America/New_York">(GMT-05:00) New York</SelectItem>
                        <SelectItem value="America/Los_Angeles">(GMT-08:00) Los Angeles</SelectItem>
                        <SelectItem value="Asia/Tokyo">(GMT+09:00) Tokyo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <Label>Format de date</Label>
                    <Select defaultValue="dd/mm/yyyy">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dd/mm/yyyy">DD/MM/YYYY</SelectItem>
                        <SelectItem value="mm/dd/yyyy">MM/DD/YYYY</SelectItem>
                        <SelectItem value="yyyy-mm-dd">YYYY-MM-DD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label>Format d'heure</Label>
                    <Select defaultValue="24h">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="24h">24 heures</SelectItem>
                        <SelectItem value="12h">12 heures (AM/PM)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
      </div>
    </MainLayout>
  )
}


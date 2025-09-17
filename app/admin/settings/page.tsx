'use client'

import { useState } from 'react'
import { 
  Save, 
  RefreshCw, 
  Upload, 
  Download, 
  Trash2, 
  Shield, 
  Mail, 
  Bell, 
  Globe, 
  Database,
  Key,
  Users,
  Settings as SettingsIcon
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'

export default function SettingsPage() {
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = () => {
    setIsSaving(true)
    // Simuler une sauvegarde
    setTimeout(() => setIsSaving(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Paramètres</h1>
          <p className="mt-2 text-gray-600">
            Configurez les paramètres de votre site et de l'administration
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exporter config
          </Button>
          <Button onClick={handleSave} disabled={isSaving}>
            <Save className="h-4 w-4 mr-2" />
            {isSaving ? 'Sauvegarde...' : 'Sauvegarder'}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">Général</TabsTrigger>
          <TabsTrigger value="site">Site web</TabsTrigger>
          <TabsTrigger value="email">Email</TabsTrigger>
          <TabsTrigger value="security">Sécurité</TabsTrigger>
          <TabsTrigger value="backup">Sauvegarde</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Informations générales</CardTitle>
                <CardDescription>
                  Configuration de base de l'administration
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="siteName">Nom du site</Label>
                  <Input id="siteName" defaultValue="DIM Voyage" />
                </div>
                <div>
                  <Label htmlFor="adminEmail">Email administrateur</Label>
                  <Input id="adminEmail" type="email" defaultValue="admin@dimvoyage.com" />
                </div>
                <div>
                  <Label htmlFor="timezone">Fuseau horaire</Label>
                  <Select defaultValue="europe/paris">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="europe/paris">Europe/Paris</SelectItem>
                      <SelectItem value="europe/london">Europe/London</SelectItem>
                      <SelectItem value="america/new_york">America/New_York</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="language">Langue par défaut</Label>
                  <Select defaultValue="fr">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fr">Français</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Español</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>
                  Configurez les notifications de l'administration
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Nouvelles réservations</Label>
                    <p className="text-sm text-gray-500">
                      Recevoir une notification pour chaque nouvelle réservation
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Modifications de contenu</Label>
                    <p className="text-sm text-gray-500">
                      Être notifié des modifications de contenu
                    </p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Rapports quotidiens</Label>
                    <p className="text-sm text-gray-500">
                      Recevoir un rapport quotidien par email
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Alertes de sécurité</Label>
                    <p className="text-sm text-gray-500">
                      Être alerté des tentatives de connexion suspectes
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="site" className="space-y-4">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Configuration du site</CardTitle>
                <CardDescription>
                  Paramètres généraux du site web
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="siteUrl">URL du site</Label>
                  <Input id="siteUrl" defaultValue="https://dimvoyage.com" />
                </div>
                <div>
                  <Label htmlFor="siteDescription">Description du site</Label>
                  <Textarea 
                    id="siteDescription" 
                    defaultValue="DIM Voyage - Votre agence de voyage de confiance pour découvrir le monde"
                  />
                </div>
                <div>
                  <Label htmlFor="keywords">Mots-clés SEO</Label>
                  <Input id="keywords" defaultValue="voyage, agence, réservation, vacances" />
                </div>
                <div>
                  <Label htmlFor="logo">Logo du site</Label>
                  <div className="flex items-center space-x-2">
                    <Input type="file" accept="image/*" />
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Maintenance</CardTitle>
                <CardDescription>
                  Mode maintenance et paramètres techniques
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Mode maintenance</Label>
                    <p className="text-sm text-gray-500">
                      Activer le mode maintenance pour les visiteurs
                    </p>
                  </div>
                  <Switch />
                </div>
                <div>
                  <Label htmlFor="maintenanceMessage">Message de maintenance</Label>
                  <Textarea 
                    id="maintenanceMessage" 
                    defaultValue="Le site est temporairement en maintenance. Nous serons de retour bientôt !"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Cache activé</Label>
                    <p className="text-sm text-gray-500">
                      Activer la mise en cache pour améliorer les performances
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div>
                  <Label htmlFor="cacheDuration">Durée du cache (minutes)</Label>
                  <Input id="cacheDuration" type="number" defaultValue="60" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="email" className="space-y-4">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Configuration SMTP</CardTitle>
                <CardDescription>
                  Paramètres du serveur email
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="smtpHost">Serveur SMTP</Label>
                  <Input id="smtpHost" defaultValue="smtp.gmail.com" />
                </div>
                <div>
                  <Label htmlFor="smtpPort">Port</Label>
                  <Input id="smtpPort" type="number" defaultValue="587" />
                </div>
                <div>
                  <Label htmlFor="smtpUser">Nom d'utilisateur</Label>
                  <Input id="smtpUser" defaultValue="noreply@dimvoyage.com" />
                </div>
                <div>
                  <Label htmlFor="smtpPassword">Mot de passe</Label>
                  <Input id="smtpPassword" type="password" />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>SSL/TLS</Label>
                    <p className="text-sm text-gray-500">
                      Utiliser une connexion sécurisée
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Templates d'emails</CardTitle>
                <CardDescription>
                  Configuration des templates d'emails automatiques
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="welcomeEmail">Email de bienvenue</Label>
                  <Textarea 
                    id="welcomeEmail" 
                    defaultValue="Bienvenue chez DIM Voyage ! Votre compte a été créé avec succès."
                  />
                </div>
                <div>
                  <Label htmlFor="reservationEmail">Email de confirmation</Label>
                  <Textarea 
                    id="reservationEmail" 
                    defaultValue="Votre réservation a été confirmée. Merci de votre confiance !"
                  />
                </div>
                <div>
                  <Label htmlFor="newsletterEmail">Email de newsletter</Label>
                  <Textarea 
                    id="newsletterEmail" 
                    defaultValue="Découvrez nos dernières offres et destinations !"
                  />
                </div>
                <Button variant="outline" className="w-full">
                  <Mail className="h-4 w-4 mr-2" />
                  Tester l'envoi d'email
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Authentification</CardTitle>
                <CardDescription>
                  Paramètres de sécurité et d'authentification
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Authentification à deux facteurs</Label>
                    <p className="text-sm text-gray-500">
                      Exiger 2FA pour tous les administrateurs
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div>
                  <Label htmlFor="sessionTimeout">Délai d'expiration de session (minutes)</Label>
                  <Input id="sessionTimeout" type="number" defaultValue="30" />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Limitation des tentatives de connexion</Label>
                    <p className="text-sm text-gray-500">
                      Bloquer après 5 tentatives échouées
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div>
                  <Label htmlFor="allowedIPs">IPs autorisées (optionnel)</Label>
                  <Textarea 
                    id="allowedIPs" 
                    placeholder="192.168.1.1, 10.0.0.1"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Permissions</CardTitle>
                <CardDescription>
                  Gestion des rôles et permissions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="adminRole">Rôle administrateur</Label>
                  <Select defaultValue="full">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full">Accès complet</SelectItem>
                      <SelectItem value="limited">Accès limité</SelectItem>
                      <SelectItem value="readonly">Lecture seule</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Permissions disponibles</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="perm-reservations" defaultChecked />
                      <Label htmlFor="perm-reservations" className="text-sm">Gestion des réservations</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="perm-users" defaultChecked />
                      <Label htmlFor="perm-users" className="text-sm">Gestion des utilisateurs</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="perm-content" defaultChecked />
                      <Label htmlFor="perm-content" className="text-sm">Gestion du contenu</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="perm-settings" defaultChecked />
                      <Label htmlFor="perm-settings" className="text-sm">Paramètres</Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="backup" className="space-y-4">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Sauvegarde automatique</CardTitle>
                <CardDescription>
                  Configuration des sauvegardes automatiques
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Sauvegarde automatique</Label>
                    <p className="text-sm text-gray-500">
                      Activer les sauvegardes automatiques
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div>
                  <Label htmlFor="backupFrequency">Fréquence</Label>
                  <Select defaultValue="daily">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hourly">Toutes les heures</SelectItem>
                      <SelectItem value="daily">Quotidienne</SelectItem>
                      <SelectItem value="weekly">Hebdomadaire</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="backupRetention">Rétention (jours)</Label>
                  <Input id="backupRetention" type="number" defaultValue="30" />
                </div>
                <div>
                  <Label htmlFor="backupLocation">Emplacement</Label>
                  <Input id="backupLocation" defaultValue="/backups/" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sauvegardes manuelles</CardTitle>
                <CardDescription>
                  Créer et gérer les sauvegardes manuelles
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Button className="w-full">
                    <Database className="h-4 w-4 mr-2" />
                    Créer une sauvegarde maintenant
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Télécharger la dernière sauvegarde
                  </Button>
                </div>
                <div className="space-y-2">
                  <Label>Sauvegardes récentes</Label>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 border rounded">
                      <div>
                        <p className="text-sm font-medium">backup_2024-01-15.sql</p>
                        <p className="text-xs text-gray-500">15 Jan 2024, 14:30</p>
                      </div>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-2 border rounded">
                      <div>
                        <p className="text-sm font-medium">backup_2024-01-14.sql</p>
                        <p className="text-xs text-gray-500">14 Jan 2024, 14:30</p>
                      </div>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

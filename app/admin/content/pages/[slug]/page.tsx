'use client'

import { useState } from 'react'
import { 
  Save, 
  Eye, 
  ArrowLeft, 
  Upload, 
  Bold, 
  Italic, 
  Underline,
  Link as LinkIcon,
  Image as ImageIcon,
  List,
  AlignLeft,
  AlignCenter,
  AlignRight
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import Link from 'next/link'

// Données simulées de la page
const pageData = {
  title: "Page d'accueil",
  slug: "accueil",
  description: "Page principale du site DIM Voyage",
  content: `
    <h1>Bienvenue chez DIM Voyage</h1>
    <p>Découvrez les plus belles destinations de Côte d'Ivoire et d'ailleurs avec notre agence de voyage de confiance.</p>
    
    <h2>Nos services</h2>
    <ul>
      <li>Réservation de billets d'avion</li>
      <li>Organisation de voyages sur mesure</li>
      <li>Hébergements de qualité</li>
      <li>Guides touristiques professionnels</li>
    </ul>
    
    <h2>Destinations populaires</h2>
    <p>Explorez les merveilles de la Côte d'Ivoire :</p>
    <ul>
      <li>Abidjan - La perle des lagunes</li>
      <li>Yamoussoukro - La capitale politique</li>
      <li>San-Pédro - Port de pêche et plages</li>
      <li>Man - Ville des montagnes</li>
    </ul>
  `,
  metaTitle: "DIM Voyage - Agence de voyage en Côte d'Ivoire",
  metaDescription: "Découvrez les plus belles destinations avec DIM Voyage. Réservation de billets, voyages sur mesure, hébergements de qualité.",
  keywords: "voyage, Côte d'Ivoire, Abidjan, réservation, agence de voyage",
  status: "publié",
  lastModified: "15 Jan 2024"
}

export default function PageEditor({ params }: { params: { slug: string } }) {
  const [content, setContent] = useState(pageData.content)
  const [title, setTitle] = useState(pageData.title)
  const [description, setDescription] = useState(pageData.description)
  const [metaTitle, setMetaTitle] = useState(pageData.metaTitle)
  const [metaDescription, setMetaDescription] = useState(pageData.metaDescription)
  const [keywords, setKeywords] = useState(pageData.keywords)
  const [status, setStatus] = useState(pageData.status)
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = () => {
    setIsSaving(true)
    // Simuler une sauvegarde
    setTimeout(() => {
      setIsSaving(false)
      alert('Page sauvegardée avec succès !')
    }, 2000)
  }

  const handlePreview = () => {
    // Ouvrir un nouvel onglet avec l'aperçu
    window.open(`/preview/${params.slug}`, '_blank')
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <Link href="/admin/content">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Éditeur de page</h1>
            <p className="text-gray-600">Modifiez le contenu de votre page</p>
          </div>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" onClick={handlePreview}>
            <Eye className="h-4 w-4 mr-2" />
            Aperçu
          </Button>
          <Button onClick={handleSave} disabled={isSaving}>
            <Save className="h-4 w-4 mr-2" />
            {isSaving ? 'Sauvegarde...' : 'Sauvegarder'}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="content" className="space-y-4">
        <TabsList>
          <TabsTrigger value="content">Contenu</TabsTrigger>
          <TabsTrigger value="seo">SEO</TabsTrigger>
          <TabsTrigger value="settings">Paramètres</TabsTrigger>
        </TabsList>

        <TabsContent value="content" className="space-y-4">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Contenu de la page</CardTitle>
                  <CardDescription>
                    Éditez le contenu principal de votre page
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="title">Titre de la page</Label>
                    <Input
                      id="title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Titre de la page"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Description courte de la page"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label>Contenu</Label>
                    <div className="border rounded-lg">
                      {/* Barre d'outils */}
                      <div className="border-b p-2 flex space-x-1">
                        <Button variant="ghost" size="sm">
                          <Bold className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Italic className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Underline className="h-4 w-4" />
                        </Button>
                        <div className="w-px bg-gray-300 mx-1"></div>
                        <Button variant="ghost" size="sm">
                          <AlignLeft className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <AlignCenter className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <AlignRight className="h-4 w-4" />
                        </Button>
                        <div className="w-px bg-gray-300 mx-1"></div>
                        <Button variant="ghost" size="sm">
                          <List className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <LinkIcon className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <ImageIcon className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      {/* Zone d'édition */}
                      <Textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Saisissez votre contenu ici..."
                        className="min-h-[400px] border-0 resize-none focus:ring-0"
                        rows={20}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Statut</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="status">Statut de publication</Label>
                    <Select value={status} onValueChange={setStatus}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="brouillon">Brouillon</SelectItem>
                        <SelectItem value="en révision">En révision</SelectItem>
                        <SelectItem value="publié">Publié</SelectItem>
                        <SelectItem value="archivé">Archivé</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="text-sm text-gray-500">
                    Dernière modification : {pageData.lastModified}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Médias</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full">
                    <Upload className="h-4 w-4 mr-2" />
                    Ajouter une image
                  </Button>
                  <div className="text-sm text-gray-500">
                    Glissez-déposez des images ici ou cliquez pour sélectionner
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="seo" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Optimisation SEO</CardTitle>
              <CardDescription>
                Optimisez votre page pour les moteurs de recherche
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="metaTitle">Titre SEO</Label>
                <Input
                  id="metaTitle"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  placeholder="Titre qui apparaîtra dans les résultats de recherche"
                />
                <p className="text-sm text-gray-500 mt-1">
                  {metaTitle.length}/60 caractères
                </p>
              </div>
              
              <div>
                <Label htmlFor="metaDescription">Description SEO</Label>
                <Textarea
                  id="metaDescription"
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  placeholder="Description qui apparaîtra dans les résultats de recherche"
                  rows={3}
                />
                <p className="text-sm text-gray-500 mt-1">
                  {metaDescription.length}/160 caractères
                </p>
              </div>
              
              <div>
                <Label htmlFor="keywords">Mots-clés</Label>
                <Input
                  id="keywords"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  placeholder="Mots-clés séparés par des virgules"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Paramètres de la page</CardTitle>
              <CardDescription>
                Configuration avancée de la page
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="slug">URL de la page</Label>
                <Input
                  id="slug"
                  value={params.slug}
                  disabled
                  placeholder="URL de la page"
                />
                <p className="text-sm text-gray-500 mt-1">
                  L'URL ne peut pas être modifiée
                </p>
              </div>
              
              <div className="space-y-2">
                <Label>Options</Label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" defaultChecked />
                    <span className="text-sm">Afficher dans le menu principal</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" defaultChecked />
                    <span className="text-sm">Autoriser les commentaires</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" />
                    <span className="text-sm">Page d'accueil</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

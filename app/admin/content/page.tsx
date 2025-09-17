'use client'

import { useState } from 'react'
import { 
  Search, 
  Filter, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  FileText,
  Image,
  Video,
  Globe,
  Calendar,
  User,
  Tag,
  Save,
  Upload,
  FolderPlus
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

// Données simulées du contenu
const contentItems = [
  {
    id: 'CNT-001',
    title: 'Page d\'accueil - Hero Section',
    type: 'page',
    status: 'publié',
    lastModified: '2024-01-10',
    author: 'Admin',
    category: 'Pages principales',
    description: 'Section principale de la page d\'accueil avec titre et CTA'
  },
  {
    id: 'CNT-002',
    title: 'Destinations populaires',
    type: 'section',
    status: 'brouillon',
    lastModified: '2024-01-09',
    author: 'Admin',
    category: 'Contenu dynamique',
    description: 'Liste des destinations les plus populaires'
  },
  {
    id: 'CNT-003',
    title: 'Image - Paris Eiffel Tower',
    type: 'image',
    status: 'publié',
    lastModified: '2024-01-08',
    author: 'Admin',
    category: 'Médias',
    description: 'Image de la tour Eiffel pour la page Paris'
  },
  {
    id: 'CNT-004',
    title: 'Vidéo de présentation',
    type: 'video',
    status: 'en révision',
    lastModified: '2024-01-07',
    author: 'Admin',
    category: 'Médias',
    description: 'Vidéo de présentation de l\'agence'
  },
  {
    id: 'CNT-005',
    title: 'Blog - Top 10 destinations',
    type: 'article',
    status: 'publié',
    lastModified: '2024-01-06',
    author: 'Admin',
    category: 'Blog',
    description: 'Article sur les 10 meilleures destinations'
  }
]

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'page':
      return <Globe className="h-4 w-4" />
    case 'section':
      return <FileText className="h-4 w-4" />
    case 'image':
      return <Image className="h-4 w-4" />
    case 'video':
      return <Video className="h-4 w-4" />
    case 'article':
      return <FileText className="h-4 w-4" />
    default:
      return <FileText className="h-4 w-4" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'publié':
      return 'bg-green-100 text-green-800'
    case 'brouillon':
      return 'bg-yellow-100 text-yellow-800'
    case 'en révision':
      return 'bg-blue-100 text-blue-800'
    case 'archivé':
      return 'bg-gray-100 text-gray-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getTypeColor = (type: string) => {
  switch (type) {
    case 'page':
      return 'bg-blue-100 text-blue-800'
    case 'section':
      return 'bg-purple-100 text-purple-800'
    case 'image':
      return 'bg-green-100 text-green-800'
    case 'video':
      return 'bg-red-100 text-red-800'
    case 'article':
      return 'bg-orange-100 text-orange-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export default function ContentPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [selectedContent, setSelectedContent] = useState<any>(null)
  const [isEditing, setIsEditing] = useState(false)

  const filteredContent = contentItems.filter(item => {
    const matchesSearch = 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter
    const matchesType = typeFilter === 'all' || item.type === typeFilter
    
    return matchesSearch && matchesStatus && matchesType
  })

  const stats = {
    total: contentItems.length,
    published: contentItems.filter(item => item.status === 'publié').length,
    draft: contentItems.filter(item => item.status === 'brouillon').length,
    review: contentItems.filter(item => item.status === 'en révision').length,
    archived: contentItems.filter(item => item.status === 'archivé').length
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion du contenu</h1>
          <p className="mt-2 text-gray-600">
            Gérez le contenu de votre site web et vos médias
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Importer
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nouveau contenu
          </Button>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total contenu
            </CardTitle>
            <FileText className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Publiés
            </CardTitle>
            <Globe className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.published}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Brouillons
            </CardTitle>
            <FileText className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.draft}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              En révision
            </CardTitle>
            <Eye className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.review}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Archivés
            </CardTitle>
            <FileText className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-600">{stats.archived}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filtres et recherche */}
      <Card>
        <CardHeader>
          <CardTitle>Filtres et recherche</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Rechercher par titre, description ou ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="sm:w-48">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filtrer par statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="publié">Publiés</SelectItem>
                  <SelectItem value="brouillon">Brouillons</SelectItem>
                  <SelectItem value="en révision">En révision</SelectItem>
                  <SelectItem value="archivé">Archivés</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="sm:w-48">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filtrer par type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les types</SelectItem>
                  <SelectItem value="page">Pages</SelectItem>
                  <SelectItem value="section">Sections</SelectItem>
                  <SelectItem value="image">Images</SelectItem>
                  <SelectItem value="video">Vidéos</SelectItem>
                  <SelectItem value="article">Articles</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Onglets pour différents types de contenu */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">Tout le contenu</TabsTrigger>
          <TabsTrigger value="pages">Pages</TabsTrigger>
          <TabsTrigger value="media">Médias</TabsTrigger>
          <TabsTrigger value="blog">Blog</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {/* Tableau du contenu */}
          <Card>
            <CardHeader>
              <CardTitle>Contenu ({filteredContent.length})</CardTitle>
              <CardDescription>
                Liste de tous les éléments de contenu
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Type</TableHead>
                      <TableHead>Titre</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Catégorie</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Dernière modification</TableHead>
                      <TableHead>Auteur</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredContent.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <div className="flex items-center">
                            {getTypeIcon(item.type)}
                            <Badge className={`ml-2 ${getTypeColor(item.type)}`}>
                              {item.type}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{item.title}</div>
                          <div className="text-sm text-gray-500">{item.id}</div>
                        </TableCell>
                        <TableCell className="max-w-xs truncate">
                          {item.description}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{item.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(item.status)}>
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div className="flex items-center">
                              <Calendar className="h-3 w-3 mr-1 text-gray-400" />
                              {item.lastModified}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <User className="h-3 w-3 mr-1 text-gray-400" />
                            {item.author}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setSelectedContent(item)}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-4xl">
                                <DialogHeader>
                                  <DialogTitle>Détails du contenu {item.id}</DialogTitle>
                                  <DialogDescription>
                                    Informations et édition de cet élément de contenu
                                  </DialogDescription>
                                </DialogHeader>
                                <Tabs defaultValue="preview" className="w-full">
                                  <TabsList>
                                    <TabsTrigger value="preview">Aperçu</TabsTrigger>
                                    <TabsTrigger value="edit">Éditer</TabsTrigger>
                                    <TabsTrigger value="settings">Paramètres</TabsTrigger>
                                  </TabsList>
                                  <TabsContent value="preview" className="space-y-4">
                                    <div className="space-y-4">
                                      <div>
                                        <h3 className="text-lg font-semibold">{item.title}</h3>
                                        <p className="text-gray-600">{item.description}</p>
                                      </div>
                                      <div className="grid grid-cols-2 gap-4">
                                        <div>
                                          <label className="text-sm font-medium text-gray-500">Type</label>
                                          <p className="text-lg">{item.type}</p>
                                        </div>
                                        <div>
                                          <label className="text-sm font-medium text-gray-500">Statut</label>
                                          <Badge className={getStatusColor(item.status)}>
                                            {item.status}
                                          </Badge>
                                        </div>
                                        <div>
                                          <label className="text-sm font-medium text-gray-500">Catégorie</label>
                                          <p className="text-lg">{item.category}</p>
                                        </div>
                                        <div>
                                          <label className="text-sm font-medium text-gray-500">Auteur</label>
                                          <p className="text-lg">{item.author}</p>
                                        </div>
                                      </div>
                                    </div>
                                  </TabsContent>
                                  <TabsContent value="edit" className="space-y-4">
                                    <div className="space-y-4">
                                      <div>
                                        <label className="text-sm font-medium">Titre</label>
                                        <Input defaultValue={item.title} />
                                      </div>
                                      <div>
                                        <label className="text-sm font-medium">Description</label>
                                        <Textarea defaultValue={item.description} />
                                      </div>
                                      <div className="grid grid-cols-2 gap-4">
                                        <div>
                                          <label className="text-sm font-medium">Statut</label>
                                          <Select defaultValue={item.status}>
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
                                        <div>
                                          <label className="text-sm font-medium">Catégorie</label>
                                          <Input defaultValue={item.category} />
                                        </div>
                                      </div>
                                      <div className="flex justify-end space-x-2">
                                        <Button variant="outline">Annuler</Button>
                                        <Button>
                                          <Save className="h-4 w-4 mr-2" />
                                          Sauvegarder
                                        </Button>
                                      </div>
                                    </div>
                                  </TabsContent>
                                  <TabsContent value="settings" className="space-y-4">
                                    <div className="space-y-4">
                                      <div>
                                        <label className="text-sm font-medium">Mots-clés</label>
                                        <Input placeholder="Ajouter des mots-clés..." />
                                      </div>
                                      <div>
                                        <label className="text-sm font-medium">URL personnalisée</label>
                                        <Input placeholder="/custom-url" />
                                      </div>
                                      <div className="flex items-center space-x-2">
                                        <input type="checkbox" id="featured" />
                                        <label htmlFor="featured" className="text-sm">
                                          Contenu mis en avant
                                        </label>
                                      </div>
                                      <div className="flex items-center space-x-2">
                                        <input type="checkbox" id="comments" />
                                        <label htmlFor="comments" className="text-sm">
                                          Autoriser les commentaires
                                        </label>
                                      </div>
                                    </div>
                                  </TabsContent>
                                </Tabs>
                              </DialogContent>
                            </Dialog>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pages" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pages du site</CardTitle>
              <CardDescription>
                Gestion des pages principales du site web
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">Page d'accueil</CardTitle>
                      <CardDescription>Page principale du site</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-sm text-gray-600">URL: /</p>
                        <p className="text-sm text-gray-600">Dernière modification: 15 Jan 2024</p>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-1" />
                            Voir
                          </Button>
                          <Button size="sm">
                            <Edit className="h-4 w-4 mr-1" />
                            Modifier
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">Destinations</CardTitle>
                      <CardDescription>Page des destinations</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-sm text-gray-600">URL: /destinations</p>
                        <p className="text-sm text-gray-600">Dernière modification: 14 Jan 2024</p>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-1" />
                            Voir
                          </Button>
                          <Button size="sm">
                            <Edit className="h-4 w-4 mr-1" />
                            Modifier
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">À propos</CardTitle>
                      <CardDescription>Page à propos de l'entreprise</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-sm text-gray-600">URL: /apropos</p>
                        <p className="text-sm text-gray-600">Dernière modification: 13 Jan 2024</p>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-1" />
                            Voir
                          </Button>
                          <Button size="sm">
                            <Edit className="h-4 w-4 mr-1" />
                            Modifier
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">Réservation</CardTitle>
                      <CardDescription>Page de réservation</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-sm text-gray-600">URL: /reservation</p>
                        <p className="text-sm text-gray-600">Dernière modification: 12 Jan 2024</p>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-1" />
                            Voir
                          </Button>
                          <Button size="sm">
                            <Edit className="h-4 w-4 mr-1" />
                            Modifier
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">Événements</CardTitle>
                      <CardDescription>Page des événements</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-sm text-gray-600">URL: /evenements</p>
                        <p className="text-sm text-gray-600">Dernière modification: 11 Jan 2024</p>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-1" />
                            Voir
                          </Button>
                          <Button size="sm">
                            <Edit className="h-4 w-4 mr-1" />
                            Modifier
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">Hébergements</CardTitle>
                      <CardDescription>Page des hébergements</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-sm text-gray-600">URL: /hebergements</p>
                        <p className="text-sm text-gray-600">Dernière modification: 10 Jan 2024</p>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-1" />
                            Voir
                          </Button>
                          <Button size="sm">
                            <Edit className="h-4 w-4 mr-1" />
                            Modifier
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="mt-6">
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Créer une nouvelle page
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="media" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Médias</CardTitle>
              <CardDescription>
                Gestion des images, vidéos et fichiers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Télécharger
                    </Button>
                    <Button variant="outline">
                      <FolderPlus className="h-4 w-4 mr-2" />
                      Nouveau dossier
                    </Button>
                  </div>
                  <div className="flex space-x-2">
                    <Select defaultValue="all">
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tous les types</SelectItem>
                        <SelectItem value="images">Images</SelectItem>
                        <SelectItem value="videos">Vidéos</SelectItem>
                        <SelectItem value="documents">Documents</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <div key={i} className="group relative">
                      <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                        <Image className="h-8 w-8 text-gray-400" />
                      </div>
                      <div className="mt-2">
                        <p className="text-sm font-medium truncate">image-{i}.jpg</p>
                        <p className="text-xs text-gray-500">2.4 MB</p>
                      </div>
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                        <div className="flex space-x-1">
                          <Button size="sm" variant="secondary">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="secondary">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="destructive">
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="blog" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Articles de blog</CardTitle>
              <CardDescription>
                Gestion des articles et actualités
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Nouvel article
                  </Button>
                  <div className="flex space-x-2">
                    <Select defaultValue="all">
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tous les statuts</SelectItem>
                        <SelectItem value="published">Publiés</SelectItem>
                        <SelectItem value="draft">Brouillons</SelectItem>
                        <SelectItem value="archived">Archivés</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      title: "Top 10 des destinations en Côte d'Ivoire",
                      excerpt: "Découvrez les plus belles destinations à visiter en Côte d'Ivoire...",
                      status: "publié",
                      date: "15 Jan 2024",
                      author: "Admin"
                    },
                    {
                      title: "Guide de voyage pour Abidjan",
                      excerpt: "Tout ce que vous devez savoir pour visiter Abidjan...",
                      status: "publié",
                      date: "14 Jan 2024",
                      author: "Admin"
                    },
                    {
                      title: "Les meilleures plages de Côte d'Ivoire",
                      excerpt: "Un guide complet des plus belles plages du pays...",
                      status: "brouillon",
                      date: "13 Jan 2024",
                      author: "Admin"
                    }
                  ].map((article, index) => (
                    <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-medium text-lg">{article.title}</h3>
                          <p className="text-gray-600 mt-1">{article.excerpt}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                            <span>Par {article.author}</span>
                            <span>{article.date}</span>
                            <Badge className={getStatusColor(article.status)}>
                              {article.status}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex space-x-2 ml-4">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

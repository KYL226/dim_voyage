'use client'

import { useState } from 'react'
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit, 
  Trash2, 
  CheckCircle, 
  XCircle, 
  Clock,
  Calendar,
  User,
  MapPin,
  Euro
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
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

// Données simulées des réservations
const reservations = [
  {
    id: 'RES-001',
    client: 'Fatou Traoré',
    email: 'fatou.traore@email.com',
    phone: '+225 07 12 34 56 78',
    destination: 'Abidjan - Yamoussoukro',
    departureDate: '2024-01-15',
    returnDate: '2024-01-22',
    passengers: 2,
    status: 'confirmée',
    amount: 820000,
    createdAt: '2024-01-10',
    notes: 'Demande de sièges côte à côte'
  },
  {
    id: 'RES-002',
    client: 'Kouassi Yao',
    email: 'kouassi.yao@email.com',
    phone: '+225 07 23 45 67 89',
    destination: 'Abidjan - San-Pédro',
    departureDate: '2024-01-14',
    returnDate: '2024-01-21',
    passengers: 1,
    status: 'en attente',
    amount: 580000,
    createdAt: '2024-01-09',
    notes: 'En attente de confirmation de paiement'
  },
  {
    id: 'RES-003',
    client: 'Aminata Diabaté',
    email: 'aminata.diabate@email.com',
    phone: '+225 07 34 56 78 90',
    destination: 'Abidjan - Man',
    departureDate: '2024-01-13',
    returnDate: '2024-01-20',
    passengers: 3,
    status: 'annulée',
    amount: 720000,
    createdAt: '2024-01-08',
    notes: 'Annulation demandée par le client'
  },
  {
    id: 'RES-004',
    client: 'Bakary Koné',
    email: 'bakary.kone@email.com',
    phone: '+225 07 45 67 89 01',
    destination: 'Abidjan - Bouaké',
    departureDate: '2024-01-12',
    returnDate: '2024-01-19',
    passengers: 2,
    status: 'confirmée',
    amount: 490000,
    createdAt: '2024-01-07',
    notes: 'Réservation standard'
  },
  {
    id: 'RES-005',
    client: 'Kadiatou Ouattara',
    email: 'kadiatou.ouattara@email.com',
    phone: '+225 07 56 78 90 12',
    destination: 'Abidjan - Korhogo',
    departureDate: '2024-01-11',
    returnDate: '2024-01-18',
    passengers: 1,
    status: 'en attente',
    amount: 425000,
    createdAt: '2024-01-06',
    notes: 'Vérification des documents en cours'
  }
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'confirmée':
      return <CheckCircle className="h-4 w-4 text-green-500" />
    case 'en attente':
      return <Clock className="h-4 w-4 text-yellow-500" />
    case 'annulée':
      return <XCircle className="h-4 w-4 text-red-500" />
    default:
      return <Clock className="h-4 w-4 text-gray-500" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'confirmée':
      return 'bg-green-100 text-green-800'
    case 'en attente':
      return 'bg-yellow-100 text-yellow-800'
    case 'annulée':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export default function ReservationsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedReservation, setSelectedReservation] = useState<any>(null)

  const filteredReservations = reservations.filter(reservation => {
    const matchesSearch = 
      reservation.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reservation.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reservation.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reservation.id.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || reservation.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const stats = {
    total: reservations.length,
    confirmed: reservations.filter(r => r.status === 'confirmée').length,
    pending: reservations.filter(r => r.status === 'en attente').length,
    cancelled: reservations.filter(r => r.status === 'annulée').length,
    totalRevenue: reservations
      .filter(r => r.status === 'confirmée')
      .reduce((sum, r) => sum + r.amount, 0)
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion des réservations</h1>
          <p className="mt-2 text-gray-600">
            Gérez et suivez toutes les réservations de vos clients
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exporter
          </Button>
          <Button>
            <Calendar className="h-4 w-4 mr-2" />
            Nouvelle réservation
          </Button>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total réservations
            </CardTitle>
            <Calendar className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Confirmées
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.confirmed}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              En attente
            </CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Annulées
            </CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.cancelled}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Revenus
            </CardTitle>
            <Euro className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{stats.totalRevenue.toLocaleString()} FCFA</div>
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
                  placeholder="Rechercher par nom, email, destination ou ID..."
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
                  <SelectItem value="confirmée">Confirmées</SelectItem>
                  <SelectItem value="en attente">En attente</SelectItem>
                  <SelectItem value="annulée">Annulées</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tableau des réservations */}
      <Card>
        <CardHeader>
          <CardTitle>Réservations ({filteredReservations.length})</CardTitle>
          <CardDescription>
            Liste de toutes les réservations avec leurs détails
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Destination</TableHead>
                  <TableHead>Dates</TableHead>
                  <TableHead>Passagers</TableHead>
                  <TableHead>Montant</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReservations.map((reservation) => (
                  <TableRow key={reservation.id}>
                    <TableCell className="font-medium">{reservation.id}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{reservation.client}</div>
                        <div className="text-sm text-gray-500">{reservation.email}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1 text-gray-400" />
                        {reservation.destination}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>Départ: {reservation.departureDate}</div>
                        <div>Retour: {reservation.returnDate}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-1 text-gray-400" />
                        {reservation.passengers}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{reservation.amount.toLocaleString()} FCFA</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(reservation.status)}>
                        {getStatusIcon(reservation.status)}
                        <span className="ml-1">{reservation.status}</span>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setSelectedReservation(reservation)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Détails de la réservation {reservation.id}</DialogTitle>
                              <DialogDescription>
                                Informations complètes sur cette réservation
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="text-sm font-medium text-gray-500">Client</label>
                                  <p className="text-lg">{reservation.client}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium text-gray-500">Email</label>
                                  <p className="text-lg">{reservation.email}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium text-gray-500">Téléphone</label>
                                  <p className="text-lg">{reservation.phone}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium text-gray-500">Destination</label>
                                  <p className="text-lg">{reservation.destination}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium text-gray-500">Date de départ</label>
                                  <p className="text-lg">{reservation.departureDate}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium text-gray-500">Date de retour</label>
                                  <p className="text-lg">{reservation.returnDate}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium text-gray-500">Nombre de passagers</label>
                                  <p className="text-lg">{reservation.passengers}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium text-gray-500">Montant</label>
                                  <p className="text-lg font-bold">{reservation.amount.toLocaleString()} FCFA</p>
                                </div>
                              </div>
                              <div>
                                <label className="text-sm font-medium text-gray-500">Notes</label>
                                <p className="text-lg">{reservation.notes}</p>
                              </div>
                              <div className="flex justify-end space-x-2">
                                <Button variant="outline">Modifier</Button>
                                <Button>Confirmer</Button>
                              </div>
                            </div>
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
    </div>
  )
}

'use client'

import { 
  Calendar, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  FileText
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

// Données simulées pour le tableau de bord
const stats = [
  {
    name: 'Réservations totales',
    value: '1,234',
    change: '+12%',
    changeType: 'positive',
    icon: Calendar,
  },
  {
    name: 'Utilisateurs actifs',
    value: '856',
    change: '+8%',
    changeType: 'positive',
    icon: Users,
  },
  {
    name: 'Revenus ce mois',
    value: '29,500,000 FCFA',
    change: '+23%',
    changeType: 'positive',
    icon: DollarSign,
  },
  {
    name: 'Taux de conversion',
    value: '3.2%',
    change: '+0.4%',
    changeType: 'positive',
    icon: TrendingUp,
  },
]

const recentReservations = [
  {
    id: 'RES-001',
    client: 'Fatou Traoré',
    destination: 'Abidjan - Yamoussoukro',
    date: '2024-01-15',
    status: 'confirmée',
    amount: '820,000 FCFA',
  },
  {
    id: 'RES-002',
    client: 'Kouassi Yao',
    destination: 'Abidjan - San-Pédro',
    date: '2024-01-14',
    status: 'en attente',
    amount: '580,000 FCFA',
  },
  {
    id: 'RES-003',
    client: 'Aminata Diabaté',
    destination: 'Abidjan - Man',
    date: '2024-01-13',
    status: 'annulée',
    amount: '720,000 FCFA',
  },
  {
    id: 'RES-004',
    client: 'Bakary Koné',
    destination: 'Abidjan - Bouaké',
    date: '2024-01-12',
    status: 'confirmée',
    amount: '490,000 FCFA',
  },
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
      return <AlertCircle className="h-4 w-4 text-gray-500" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'confirmée':
      return 'text-green-700 bg-green-100'
    case 'en attente':
      return 'text-yellow-700 bg-yellow-100'
    case 'annulée':
      return 'text-red-700 bg-red-100'
    default:
      return 'text-gray-700 bg-gray-100'
  }
}

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="mt-2 text-gray-600">
          Vue d'ensemble de votre activité et de vos réservations
        </p>
      </div>

      {/* Statistiques principales */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.name}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <TrendingUp className="h-3 w-3 mr-1" />
                {stat.change} par rapport au mois dernier
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Contenu principal */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Réservations récentes */}
        <Card>
          <CardHeader>
            <CardTitle>Réservations récentes</CardTitle>
            <CardDescription>
              Les dernières réservations enregistrées
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentReservations.map((reservation) => (
                <div
                  key={reservation.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(reservation.status)}
                    <div>
                      <p className="font-medium text-gray-900">
                        {reservation.client}
                      </p>
                      <p className="text-sm text-gray-500">
                        {reservation.destination}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">
                      {reservation.amount}
                    </p>
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(reservation.status)}`}
                    >
                      {reservation.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Link href="/admin/reservations">
                <Button variant="outline" className="w-full">
                  Voir toutes les réservations
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Actions rapides */}
        <Card>
          <CardHeader>
            <CardTitle>Actions rapides</CardTitle>
            <CardDescription>
              Accès rapide aux fonctions principales
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-3">
              <Link href="/admin/reservations">
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="mr-2 h-4 w-4" />
                  Gérer les réservations
                </Button>
              </Link>
              <Link href="/admin/users">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="mr-2 h-4 w-4" />
                  Gérer les utilisateurs
                </Button>
              </Link>
              <Link href="/admin/content">
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="mr-2 h-4 w-4" />
                  Modifier le contenu
                </Button>
              </Link>
              <Link href="/admin/analytics">
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Voir les statistiques
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Graphiques et métriques avancées */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Réservations par mois</CardTitle>
            <CardDescription>
              Évolution des réservations sur 6 mois
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center text-gray-500">
              Graphique des réservations (à implémenter)
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Destinations populaires</CardTitle>
            <CardDescription>
              Top 5 des destinations les plus réservées
            </CardDescription>
          </CardHeader>
          <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Abidjan - Yamoussoukro</span>
                  <span className="text-sm font-medium">45 réservations</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Abidjan - San-Pédro</span>
                  <span className="text-sm font-medium">32 réservations</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Abidjan - Man</span>
                  <span className="text-sm font-medium">28 réservations</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Abidjan - Bouaké</span>
                  <span className="text-sm font-medium">24 réservations</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Abidjan - Korhogo</span>
                  <span className="text-sm font-medium">19 réservations</span>
                </div>
              </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Statut des réservations</CardTitle>
            <CardDescription>
              Répartition par statut
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  <span className="text-sm">Confirmées</span>
                </div>
                <span className="text-sm font-medium">65%</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 text-yellow-500 mr-2" />
                  <span className="text-sm">En attente</span>
                </div>
                <span className="text-sm font-medium">25%</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <XCircle className="h-4 w-4 text-red-500 mr-2" />
                  <span className="text-sm">Annulées</span>
                </div>
                <span className="text-sm font-medium">10%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

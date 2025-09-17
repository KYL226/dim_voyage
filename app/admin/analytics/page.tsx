'use client'

import { useState } from 'react'
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Calendar, 
  DollarSign,
  Eye,
  MousePointer,
  Clock,
  Globe,
  Smartphone,
  Monitor,
  Download,
  RefreshCw,
  Filter,
  Calendar as CalendarIcon
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

// Données simulées pour les analytics
const overviewStats = {
  totalVisitors: 15420,
  visitorsChange: '+12.5%',
  pageViews: 45230,
  pageViewsChange: '+8.3%',
  bounceRate: 34.2,
  bounceRateChange: '-2.1%',
  avgSessionDuration: '3m 24s',
  sessionDurationChange: '+15.2%',
  conversionRate: 3.2,
  conversionRateChange: '+0.8%',
  revenue: 29500000,
  revenueChange: '+18.7%'
}

const topPages = [
  { page: '/', views: 12540, visitors: 8920, bounceRate: 28.5 },
  { page: '/destinations', views: 8930, visitors: 6540, bounceRate: 32.1 },
  { page: '/apropos', views: 4560, visitors: 3420, bounceRate: 45.2 },
  { page: '/reservation', views: 2340, visitors: 1890, bounceRate: 38.7 },
  { page: '/evenements', views: 1890, visitors: 1450, bounceRate: 41.3 }
]

const trafficSources = [
  { source: 'Recherche organique', visitors: 6540, percentage: 42.4, change: '+15.2%' },
  { source: 'Réseaux sociaux', visitors: 3420, percentage: 22.2, change: '+8.7%' },
  { source: 'Direct', visitors: 2890, percentage: 18.7, change: '+3.1%' },
  { source: 'Référencement', visitors: 1890, percentage: 12.3, change: '-2.4%' },
  { source: 'Email', visitors: 680, percentage: 4.4, change: '+12.8%' }
]

const deviceStats = [
  { device: 'Desktop', visitors: 8920, percentage: 57.8, change: '+5.2%' },
  { device: 'Mobile', visitors: 5230, percentage: 33.9, change: '+18.7%' },
  { device: 'Tablet', visitors: 1270, percentage: 8.3, change: '-3.1%' }
]

const countryStats = [
  { country: 'Côte d\'Ivoire', visitors: 8920, percentage: 57.8, change: '+12.4%' },
  { country: 'Sénégal', visitors: 2340, percentage: 15.2, change: '+8.7%' },
  { country: 'Mali', visitors: 1890, percentage: 12.3, change: '+5.2%' },
  { country: 'Burkina Faso', visitors: 1270, percentage: 8.2, change: '+15.8%' },
  { country: 'Autres', visitors: 1000, percentage: 6.5, change: '+2.1%' }
]

const recentActivity = [
  { time: '14:32', action: 'Nouvelle réservation', user: 'Fatou Traoré', details: 'Abidjan - Yamoussoukro' },
  { time: '14:15', action: 'Connexion utilisateur', user: 'Kouassi Yao', details: 'Session de 5min' },
  { time: '13:58', action: 'Page visitée', user: 'Visiteur anonyme', details: '/destinations' },
  { time: '13:42', action: 'Nouvelle inscription', user: 'Aminata Diabaté', details: 'Compte créé' },
  { time: '13:25', action: 'Réservation annulée', user: 'Bakary Koné', details: 'Abidjan - San-Pédro' }
]

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('30d')
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    // Simuler un rafraîchissement
    setTimeout(() => setIsRefreshing(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics & Statistiques</h1>
          <p className="mt-2 text-gray-600">
            Analysez les performances de votre site et le comportement des utilisateurs
          </p>
        </div>
        <div className="flex space-x-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">7 derniers jours</SelectItem>
              <SelectItem value="30d">30 derniers jours</SelectItem>
              <SelectItem value="90d">90 derniers jours</SelectItem>
              <SelectItem value="1y">1 an</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={handleRefresh} disabled={isRefreshing}>
            <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Actualiser
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exporter
          </Button>
        </div>
      </div>

      {/* Statistiques principales */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Visiteurs uniques
            </CardTitle>
            <Users className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {overviewStats.totalVisitors.toLocaleString()}
            </div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              {overviewStats.visitorsChange}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Pages vues
            </CardTitle>
            <Eye className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {overviewStats.pageViews.toLocaleString()}
            </div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              {overviewStats.pageViewsChange}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Taux de rebond
            </CardTitle>
            <MousePointer className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {overviewStats.bounceRate}%
            </div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingDown className="h-3 w-3 mr-1" />
              {overviewStats.bounceRateChange}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Durée moyenne
            </CardTitle>
            <Clock className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {overviewStats.avgSessionDuration}
            </div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              {overviewStats.sessionDurationChange}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Métriques de conversion */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Taux de conversion
            </CardTitle>
            <BarChart3 className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {overviewStats.conversionRate}%
            </div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              {overviewStats.conversionRateChange}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Revenus
            </CardTitle>
            <DollarSign className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {overviewStats.revenue.toLocaleString()} FCFA
            </div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              {overviewStats.revenueChange}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Sessions actives
            </CardTitle>
            <Globe className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">23</div>
            <p className="text-xs text-gray-500 mt-1">
              En ce moment
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Onglets pour différentes vues */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
          <TabsTrigger value="traffic">Trafic</TabsTrigger>
          <TabsTrigger value="content">Contenu</TabsTrigger>
          <TabsTrigger value="conversion">Conversion</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Graphique des visiteurs */}
            <Card>
              <CardHeader>
                <CardTitle>Visiteurs par jour</CardTitle>
                <CardDescription>
                  Évolution du nombre de visiteurs sur la période sélectionnée
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-gray-500">
                  Graphique des visiteurs (à implémenter)
                </div>
              </CardContent>
            </Card>

            {/* Pages les plus visitées */}
            <Card>
              <CardHeader>
                <CardTitle>Pages les plus visitées</CardTitle>
                <CardDescription>
                  Top 5 des pages les plus consultées
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topPages.map((page, index) => (
                    <div key={page.page} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium">{page.page}</p>
                          <p className="text-sm text-gray-500">{page.visitors} visiteurs</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{page.views.toLocaleString()}</p>
                        <p className="text-sm text-gray-500">{page.bounceRate}% rebond</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="traffic" className="space-y-4">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Sources de trafic */}
            <Card>
              <CardHeader>
                <CardTitle>Sources de trafic</CardTitle>
                <CardDescription>
                  D'où viennent vos visiteurs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {trafficSources.map((source, index) => (
                    <div key={source.source} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{source.source}</span>
                        <span className="text-sm text-gray-500">{source.percentage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${source.percentage}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>{source.visitors.toLocaleString()} visiteurs</span>
                        <span className={source.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}>
                          {source.change}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Appareils */}
            <Card>
              <CardHeader>
                <CardTitle>Appareils utilisés</CardTitle>
                <CardDescription>
                  Répartition par type d'appareil
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {deviceStats.map((device) => (
                    <div key={device.device} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                          {device.device === 'Desktop' && <Monitor className="h-4 w-4" />}
                          {device.device === 'Mobile' && <Smartphone className="h-4 w-4" />}
                          {device.device === 'Tablet' && <Monitor className="h-4 w-4" />}
                          <span className="text-sm font-medium">{device.device}</span>
                        </div>
                        <span className="text-sm text-gray-500">{device.percentage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full" 
                          style={{ width: `${device.percentage}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>{device.visitors.toLocaleString()} visiteurs</span>
                        <span className={device.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}>
                          {device.change}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Géolocalisation */}
          <Card>
            <CardHeader>
              <CardTitle>Géolocalisation</CardTitle>
              <CardDescription>
                Visiteurs par pays
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {countryStats.map((country) => (
                  <div key={country.country} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{country.country}</span>
                      <span className="text-sm text-gray-500">{country.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-purple-600 h-2 rounded-full" 
                        style={{ width: `${country.percentage}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>{country.visitors.toLocaleString()} visiteurs</span>
                      <span className={country.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}>
                        {country.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance du contenu</CardTitle>
              <CardDescription>
                Analyse des performances de vos pages
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-gray-500">
                Analyse de contenu détaillée (à implémenter)
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="conversion" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Funnel de conversion</CardTitle>
              <CardDescription>
                Analyse du parcours de conversion des utilisateurs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-gray-500">
                Funnel de conversion (à implémenter)
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Activité récente */}
      <Card>
        <CardHeader>
          <CardTitle>Activité récente</CardTitle>
          <CardDescription>
            Dernières actions sur le site
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.user} - {activity.details}</p>
                </div>
                <div className="text-xs text-gray-500">{activity.time}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

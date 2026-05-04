import { mockDashboardStats, mockStudents, mockGrades, mockAbsences, mockPayments } from '../data/mockData'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ScatterChart, Scatter, ZAxis
} from 'recharts'
import { BarChart3, TrendingUp, Users, AlertTriangle, Filter, Download } from 'lucide-react'

export default function Analytics() {
  const stats = mockDashboardStats

  // Données pour analyse corrélation notes/absences
  const correlationData = mockStudents.map(s => {
    const studentAbsences = mockAbsences.filter(a => a.studentId === s.id).reduce((sum, a) => sum + a.duration, 0)
    return {
      name: `${s.lastName} ${s.firstName}`,
      moyenne: s.moyenne,
      absences: studentAbsences,
      filiere: s.filiere,
    }
  })

  // Performance par filière
  const filierePerformance = [
    { filiere: 'Informatique', moyenne: 14.2, tauxReussite: 82, tauxAbsenteisme: 6.5 },
    { filiere: 'Mathématiques', moyenne: 13.8, tauxReussite: 78, tauxAbsenteisme: 7.2 },
    { filiere: 'Physique', moyenne: 12.1, tauxReussite: 65, tauxAbsenteisme: 11.3 },
    { filiere: 'Chimie', moyenne: 13.5, tauxReussite: 75, tauxAbsenteisme: 8.1 },
    { filiere: 'Biologie', moyenne: 14.0, tauxReussite: 80, tauxAbsenteisme: 7.0 },
    { filiere: 'Génie Civil', moyenne: 15.2, tauxReussite: 88, tauxAbsenteisme: 5.2 },
  ]

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4']

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytique Big Data</h1>
          <p className="text-gray-500 mt-1">Analyses avancées et indicateurs décisionnels</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filtrer
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Exporter rapport
          </button>
        </div>
      </div>

      {/* KPI Big Data */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-50 rounded-lg"><Users className="w-5 h-5 text-blue-600" /></div>
            <span className="text-sm text-gray-500">Étudiants analysés</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{mockStudents.length}</p>
        </div>
        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-50 rounded-lg"><TrendingUp className="w-5 h-5 text-green-600" /></div>
            <span className="text-sm text-gray-500">Moyenne globale</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {(mockStudents.reduce((sum, s) => sum + s.moyenne, 0) / mockStudents.length).toFixed(2)}/20
          </p>
        </div>
        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-50 rounded-lg"><AlertTriangle className="w-5 h-5 text-red-600" /></div>
            <span className="text-sm text-gray-500">Anomalies détectées</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {mockGrades.filter(g => g.status === 'anomaly').length + mockStudents.filter(s => s.moyenne < 10).length}
          </p>
        </div>
        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-50 rounded-lg"><BarChart3 className="w-5 h-5 text-purple-600" /></div>
            <span className="text-sm text-gray-500">Taux de réussite</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{stats.tauxReussite}%</p>
        </div>
      </div>

      {/* Performance par filière */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance par Filière</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={filierePerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="filiere" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <RechartsTooltip />
              <Legend />
              <Bar dataKey="moyenne" name="Moyenne" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="tauxReussite" name="Taux Réussite (%)" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Radar Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={filierePerformance}>
              <PolarGrid />
              <PolarAngleAxis dataKey="filiere" tick={{ fontSize: 11 }} />
              <PolarRadiusAxis angle={30} domain={[0, 20]} />
              <Radar name="Moyenne" dataKey="moyenne" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
              <Radar name="Taux Réussite/5" dataKey="tauxReussite" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
              <Legend />
              <RechartsTooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Corrélation Notes/Absences */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Corrélation Moyenne / Absences</h3>
        <p className="text-sm text-gray-500 mb-4">Analyse de l'impact des absences sur les performances académiques</p>
        <ResponsiveContainer width="100%" height={350}>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis type="number" dataKey="absences" name="Absences (h)" unit="h" tick={{ fontSize: 12 }} />
            <YAxis type="number" dataKey="moyenne" name="Moyenne" unit="/20" domain={[0, 20]} tick={{ fontSize: 12 }} />
            <ZAxis type="category" dataKey="filiere" />
            <RechartsTooltip cursor={{ strokeDasharray: '3 3' }} content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload
                return (
                  <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
                    <p className="font-semibold text-gray-900">{data.name}</p>
                    <p className="text-sm text-gray-600">Filière: {data.filiere}</p>
                    <p className="text-sm text-gray-600">Moyenne: {data.moyenne}/20</p>
                    <p className="text-sm text-gray-600">Absences: {data.absences}h</p>
                  </div>
                )
              }
              return null
            }} />
            <Scatter data={correlationData} fill="#3b82f6" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* Tendances financières */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tendances des Paiements</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={stats.paiementsParMois}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="mois" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
            <RechartsTooltip formatter={(v) => `${v.toLocaleString()} DH`} />
            <Legend />
            <Line type="monotone" dataKey="montant" name="Montant perçu" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="attendu" name="Montant attendu" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Tableau de synthèse Big Data */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Rapport d'Analyse Big Data</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Indicateur</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Valeur</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Tendance</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Recommandation</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm font-medium text-gray-900">Taux de réussite global</td>
                <td className="py-3 px-4 text-sm text-green-600 font-semibold">{stats.tauxReussite}%</td>
                <td className="py-3 px-4 text-sm text-green-600">↗ +1.3%</td>
                <td className="py-3 px-4 text-sm text-gray-600">Maintenir les actions actuelles</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm font-medium text-gray-900">Taux d'absentéisme</td>
                <td className="py-3 px-4 text-sm text-amber-600 font-semibold">{stats.tauxAbsenteisme}%</td>
                <td className="py-3 px-4 text-sm text-green-600">↘ -0.8%</td>
                <td className="py-3 px-4 text-sm text-gray-600">Continuer le suivi renforcé</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm font-medium text-gray-900">Étudiants à risque</td>
                <td className="py-3 px-4 text-sm text-red-600 font-semibold">{stats.etudiantsRisque}</td>
                <td className="py-3 px-4 text-sm text-red-600">↗ +5</td>
                <td className="py-3 px-4 text-sm text-gray-600">Intervention rapide recommandée</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm font-medium text-gray-900">Recouvrement financier</td>
                <td className="py-3 px-4 text-sm text-amber-600 font-semibold">88.5%</td>
                <td className="py-3 px-4 text-sm text-red-600">↘ -3.5%</td>
                <td className="py-3 px-4 text-sm text-gray-600">Relances nécessaires</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-sm font-medium text-gray-900">Moyenne générale</td>
                <td className="py-3 px-4 text-sm text-blue-600 font-semibold">13.8/20</td>
                <td className="py-3 px-4 text-sm text-green-600">↗ +0.4</td>
                <td className="py-3 px-4 text-sm text-gray-600">Progression satisfaisante</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

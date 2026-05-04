import StatCard from '../components/StatCard'
import { mockDashboardStats } from '../data/mockData'
import {
  Users,
  GraduationCap,
  BookOpen,
  TrendingUp,
  AlertTriangle,
  DollarSign,
  Clock,
  FileCheck
} from 'lucide-react'
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
  LineChart, Line, AreaChart, Area
} from 'recharts'

export default function Dashboard() {
  const stats = mockDashboardStats

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Tableau de Bord</h1>
        <p className="text-gray-500 mt-1">Vue d'ensemble de l'activité universitaire</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Étudiants" value={stats.totalStudents.toLocaleString()} subtitle="Actuellement inscrits" icon={Users} color="blue" trend={5.2} />
        <StatCard title="Total Enseignants" value={stats.totalTeachers} subtitle="Dont 2 en congé" icon={GraduationCap} color="green" trend={2.1} />
        <StatCard title="Taux de Réussite" value={`${stats.tauxReussite}%`} subtitle="Année 2023-2024" icon={TrendingUp} color="purple" trend={1.3} />
        <StatCard title="Montant Perçu" value={`${(stats.montantTotalPerçu / 1000000).toFixed(2)}M DH`} subtitle={`Sur ${(stats.montantTotalAttendu / 1000000).toFixed(2)}M attendus`} icon={DollarSign} color="amber" trend={-3.5} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Formations" value={stats.totalFormations} subtitle="Actives" icon={BookOpen} color="cyan" />
        <StatCard title="Taux d'Abséntéisme" value={`${stats.tauxAbsenteisme}%`} subtitle="Moyenne annuelle" icon={Clock} color="red" trend={-0.8} />
        <StatCard title="Étudiants à Risque" value={stats.etudiantsRisque} subtitle="Nécessitent attention" icon={AlertTriangle} color="red" />
        <StatCard title="Inscriptions en Attente" value={stats.inscriptionsEnAttente} subtitle="À valider" icon={FileCheck} color="amber" />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Répartition par Filière</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={stats.repartitionFilieres}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {stats.repartitionFilieres.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <RechartsTooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Évolution du Taux de Réussite</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={stats.evolutionReussite}>
              <defs>
                <linearGradient id="colorReussite" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="year" tick={{ fontSize: 12 }} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 12 }} />
              <RechartsTooltip />
              <Area type="monotone" dataKey="taux" stroke="#3b82f6" fillOpacity={1} fill="url(#colorReussite)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Paiements Mensuels (DH)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.paiementsParMois}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="mois" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <RechartsTooltip formatter={(v) => `${v.toLocaleString()} DH`} />
              <Legend />
              <Bar dataKey="montant" name="Perçu" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="attendu" name="Attendu" fill="#e5e7eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performeurs</h3>
            <div className="space-y-3">
              {stats.topPerformers.map((student, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-bold">
                      {idx + 1}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{student.name}</p>
                      <p className="text-xs text-gray-500">{student.filiere}</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-green-600">{student.moyenne}/20</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Étudiants à Risque</h3>
            <div className="space-y-3">
              {stats.studentsAtRisk.map((student, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-red-100 text-red-700 rounded-full flex items-center justify-center text-sm font-bold">
                      {idx + 1}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{student.name}</p>
                      <p className="text-xs text-gray-500">{student.filiere} — {student.absences} absences</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-red-600">{student.moyenne}/20</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

import DataTable from '../components/DataTable'
import { mockFormations } from '../data/mockData'
import { BookOpen, Plus, Users, Clock } from 'lucide-react'

export default function Formations() {
  const columns = [
    { header: 'ID', accessor: (f) => f.id, sortable: true },
    { header: 'Nom', accessor: (f) => f.name, sortable: true },
    { header: 'Filière', accessor: (f) => f.filiere, sortable: true },
    { header: 'Niveau', accessor: (f) => f.niveau, sortable: true },
    { header: 'Durée', accessor: (f) => f.duration, sortable: true },
    { header: 'Semestres', accessor: (f) => f.semesters, sortable: true },
    { header: 'Étudiants', accessor: (f) => f.studentsCount, sortable: true, render: (f) => (
      <div className="flex items-center gap-1">
        <Users className="w-4 h-4 text-gray-400" />
        <span>{f.studentsCount}</span>
      </div>
    )},
    { header: 'Statut', accessor: (f) => f.status, type: 'status', sortable: true },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Formations</h1>
          <p className="text-gray-500 mt-1">{mockFormations.length} formations actives</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Nouvelle formation
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <BookOpen className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{mockFormations.length}</p>
            <p className="text-sm text-gray-500">Formations totales</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <Users className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {mockFormations.reduce((sum, f) => sum + f.studentsCount, 0).toLocaleString()}
            </p>
            <p className="text-sm text-gray-500">Étudiants inscrits</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-purple-50 rounded-xl">
            <Clock className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {mockFormations.reduce((sum, f) => sum + f.semesters, 0)}
            </p>
            <p className="text-sm text-gray-500">Semestres au total</p>
          </div>
        </div>
      </div>

      <DataTable data={mockFormations} columns={columns} title="Liste des formations" pageSize={6} />
    </div>
  )
}

import DataTable from '../components/DataTable'
import { mockTeachers } from '../data/mockData'
import { UserPlus } from 'lucide-react'

export default function Teachers() {
  const columns = [
    { header: 'ID', accessor: (t) => t.id, sortable: true },
    { header: 'Nom', accessor: (t) => t.lastName, sortable: true, render: (t) => `${t.firstName} ${t.lastName}` },
    { header: 'Email', accessor: (t) => t.email, sortable: true },
    { header: 'Spécialité', accessor: (t) => t.specialite, sortable: true },
    { header: 'Grade', accessor: (t) => t.grade, sortable: true },
    { header: 'Département', accessor: (t) => t.department, sortable: true },
    { header: 'Cours', accessor: (t) => t.courses.length, sortable: true, render: (t) => t.courses.join(', ') },
    { header: 'Statut', accessor: (t) => t.status, type: 'status', sortable: true },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Enseignants</h1>
          <p className="text-gray-500 mt-1">{mockTeachers.length} enseignants enregistrés</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <UserPlus className="w-4 h-4" />
          Ajouter un enseignant
        </button>
      </div>

      <DataTable data={mockTeachers} columns={columns} title="Liste des enseignants" pageSize={6} />
    </div>
  )
}
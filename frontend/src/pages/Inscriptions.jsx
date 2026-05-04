import DataTable from '../components/DataTable'
import { mockInscriptions, mockStudents, mockFormations } from '../data/mockData'
import { ClipboardCheck, Clock, CheckCircle, XCircle } from 'lucide-react'

export default function Inscriptions() {
  const getStudentName = (id) => {
    const s = mockStudents.find(st => st.id === id)
    return s ? `${s.lastName} ${s.firstName}` : id
  }

  const getFormationName = (id) => {
    const f = mockFormations.find(fo => fo.id === id)
    return f ? f.name : id
  }

  const columns = [
    { header: 'ID', accessor: (i) => i.id, sortable: true },
    { header: 'Étudiant', accessor: (i) => getStudentName(i.studentId), sortable: true },
    { header: 'Formation', accessor: (i) => getFormationName(i.formationId), sortable: true },
    { header: 'Année', accessor: (i) => i.academicYear, sortable: true },
    { header: 'Semestre', accessor: (i) => i.semester, sortable: true },
    { header: 'Date', accessor: (i) => i.date, sortable: true },
    { header: 'Statut', accessor: (i) => i.status, type: 'status', sortable: true },
    { header: 'Validé par', accessor: (i) => i.validatedBy || '-', sortable: true },
  ]

    const validated = mockInscriptions.filter(i => i.status === 'validated').length
    const pending = mockInscriptions.filter(i => i.status === 'pending').length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-2xl font-bold text-gray-900">Gestion des Inscriptions</h1>
            <p className="text-gray-500 mt-1">{mockInscriptions.length} inscriptions enregistrées</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
            <ClipboardCheck className="w-4 h-4" />
                Nouvelle inscription
        </button>
        </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <ClipboardCheck className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{mockInscriptions.length}</p>
            <p className="text-sm text-gray-500">Total inscriptions</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{validated}</p>
            <p className="text-sm text-gray-500">Validées</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-amber-50 rounded-xl">
            <Clock className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{pending}</p>
            <p className="text-sm text-gray-500">En attente</p>
          </div>
        </div>
      </div>

      <DataTable data={mockInscriptions} columns={columns} title="Liste des inscriptions" pageSize={5} />
    </div>
  )
}
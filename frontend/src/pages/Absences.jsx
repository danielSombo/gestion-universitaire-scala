import DataTable from '../components/DataTable'
import { mockAbsences, mockStudents, mockCourses } from '../data/mockData'
import { CalendarX, AlertTriangle, CheckCircle, Clock } from 'lucide-react'

export default function Absences() {
  const getStudentName = (id) => {
    const s = mockStudents.find(st => st.id === id)
    return s ? `${s.lastName} ${s.firstName}` : id
  }

  const getCourseName = (id) => {
    const c = mockCourses.find(co => co.id === id)
    return c ? c.name : id
  }

  const columns = [
    { header: 'ID', accessor: (a) => a.id, sortable: true },
    { header: 'Étudiant', accessor: (a) => getStudentName(a.studentId), sortable: true },
    { header: 'Matière', accessor: (a) => getCourseName(a.courseId), sortable: true },
    { header: 'Date', accessor: (a) => a.date, sortable: true },
    { header: 'Durée (h)', accessor: (a) => a.duration, sortable: true },
    { header: 'Type', accessor: (a) => a.type, type: 'status', sortable: true },
    { header: 'Justification', accessor: (a) => a.justification || '-', sortable: true },
    { header: 'Statut', accessor: (a) => a.status, type: 'status', sortable: true },
  ]

  const justified = mockAbsences.filter(a => a.status === 'justified').length
  const unjustified = mockAbsences.filter(a => a.status === 'unjustified').length
  const totalHours = mockAbsences.reduce((sum, a) => sum + a.duration, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Absences</h1>
          <p className="text-gray-500 mt-1">{mockAbsences.length} absences enregistrées</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <CalendarX className="w-4 h-4" />
          Déclarer une absence
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <CalendarX className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{mockAbsences.length}</p>
            <p className="text-sm text-gray-500">Total absences</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{justified}</p>
            <p className="text-sm text-gray-500">Justifiées</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-red-50 rounded-xl">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{unjustified}</p>
            <p className="text-sm text-gray-500">Non justifiées</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-amber-50 rounded-xl">
            <Clock className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{totalHours}h</p>
            <p className="text-sm text-gray-500">Heures manquées</p>
          </div>
        </div>
      </div>

      <DataTable data={mockAbsences} columns={columns} title="Liste des absences" pageSize={8} />
    </div>
  )
}
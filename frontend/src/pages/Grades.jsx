import DataTable from '../components/DataTable'
import { mockGrades, mockStudents, mockCourses } from '../data/mockData'
import { FileText, AlertTriangle, TrendingUp, Award } from 'lucide-react'

export default function Grades() {
  const getStudentName = (id) => {
    const s = mockStudents.find(st => st.id === id)
    return s ? `${s.lastName} ${s.firstName}` : id
  }

  const getCourseName = (id) => {
    const c = mockCourses.find(co => co.id === id)
    return c ? c.name : id
  }

  const columns = [
    { header: 'ID', accessor: (g) => g.id, sortable: true },
    { header: 'Étudiant', accessor: (g) => getStudentName(g.studentId), sortable: true },
    { header: 'Matière', accessor: (g) => getCourseName(g.courseId), sortable: true },
    { header: 'Note CC', accessor: (g) => g.noteCC, sortable: true, render: (g) => (
      <span className="font-medium">{g.noteCC}/20</span>
    )},
    { header: 'Note Exam', accessor: (g) => g.noteExam, sortable: true, render: (g) => (
      <span className="font-medium">{g.noteExam}/20</span>
    )},
    { header: 'Moyenne', accessor: (g) => g.moyenne, sortable: true, render: (g) => (
      <span className={`font-bold ${g.moyenne >= 12 ? 'text-green-600' : g.moyenne >= 10 ? 'text-amber-600' : 'text-red-600'}`}>
        {g.moyenne}/20
      </span>
    )},
    { header: 'Semestre', accessor: (g) => g.semester, sortable: true },
    { header: 'Statut', accessor: (g) => g.status, type: 'status', sortable: true },
  ]

  const anomalies = mockGrades.filter(g => g.status === 'anomaly').length
  const avgGrade = (mockGrades.reduce((sum, g) => sum + g.moyenne, 0) / mockGrades.length).toFixed(2)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Notes</h1>
          <p className="text-gray-500 mt-1">{mockGrades.length} notes enregistrées</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <FileText className="w-4 h-4" />
          Saisir des notes
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <FileText className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{mockGrades.length}</p>
            <p className="text-sm text-gray-500">Notes totales</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{avgGrade}</p>
            <p className="text-sm text-gray-500">Moyenne générale</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-red-50 rounded-xl">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{anomalies}</p>
            <p className="text-sm text-gray-500">Anomalies détectées</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-purple-50 rounded-xl">
            <Award className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {mockGrades.filter(g => g.moyenne >= 16).length}
            </p>
            <p className="text-sm text-gray-500">Mentions</p>
          </div>
        </div>
      </div>

      <DataTable data={mockGrades} columns={columns} title="Liste des notes" pageSize={8} />
    </div>
  )
}
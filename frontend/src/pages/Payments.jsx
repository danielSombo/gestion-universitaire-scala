import DataTable from '../components/DataTable'
import { mockPayments, mockStudents } from '../data/mockData'
import { CreditCard, DollarSign, CheckCircle, Clock, XCircle, TrendingUp } from 'lucide-react'

export default function Payments() {
  const getStudentName = (id) => {
    const s = mockStudents.find(st => st.id === id)
    return s ? `${s.lastName} ${s.firstName}` : id
  }

  const columns = [
    { header: 'ID', accessor: (p) => p.id, sortable: true },
    { header: 'Étudiant', accessor: (p) => getStudentName(p.studentId), sortable: true },
    { header: 'Montant (DH)', accessor: (p) => p.amount, sortable: true, render: (p) => (
      <span className="font-semibold">{p.amount.toLocaleString()} DH</span>
    )},
    { header: 'Type', accessor: (p) => p.type, sortable: true },
    { header: 'Date', accessor: (p) => p.date, sortable: true },
    { header: 'Méthode', accessor: (p) => p.method || '-', sortable: true },
    { header: 'Référence', accessor: (p) => p.reference || '-', sortable: true },
    { header: 'Statut', accessor: (p) => p.status, type: 'status', sortable: true },
  ]

  const totalPaid = mockPayments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0)
  const totalPending = mockPayments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0)
  const totalUnpaid = mockPayments.filter(p => p.status === 'unpaid').reduce((sum, p) => sum + p.amount, 0)
  const total = totalPaid + totalPending + totalUnpaid

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Paiements</h1>
          <p className="text-gray-500 mt-1">{mockPayments.length} transactions enregistrées</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <CreditCard className="w-4 h-4" />
          Enregistrer un paiement
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <DollarSign className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{(total / 1000).toFixed(0)}k DH</p>
            <p className="text-sm text-gray-500">Montant total</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{(totalPaid / 1000).toFixed(0)}k DH</p>
            <p className="text-sm text-gray-500">Payé</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-amber-50 rounded-xl">
            <Clock className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{(totalPending / 1000).toFixed(0)}k DH</p>
            <p className="text-sm text-gray-500">En attente</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-red-50 rounded-xl">
            <XCircle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{(totalUnpaid / 1000).toFixed(0)}k DH</p>
            <p className="text-sm text-gray-500">Non payé</p>
          </div>
        </div>
      </div>

      {/* Synthèse financière */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Synthèse Financière</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">Taux de recouvrement</span>
              <span className="font-semibold text-gray-900">{((totalPaid / total) * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${(totalPaid / total) * 100}%` }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">En attente</span>
              <span className="font-semibold text-gray-900">{((totalPending / total) * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div className="bg-amber-500 h-2.5 rounded-full" style={{ width: `${(totalPending / total) * 100}%` }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">Non payé</span>
              <span className="font-semibold text-gray-900">{((totalUnpaid / total) * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div className="bg-red-500 h-2.5 rounded-full" style={{ width: `${(totalUnpaid / total) * 100}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      <DataTable data={mockPayments} columns={columns} title="Liste des paiements" pageSize={8} />
    </div>
  )
}


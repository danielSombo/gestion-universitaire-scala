import { useState } from 'react'
import DataTable from '../components/DataTable'
import { mockStudents } from '../data/mockData'
import { Plus, Eye, Edit, Trash2, UserPlus } from 'lucide-react'

export default function Students() {
  const [showModal, setShowModal] = useState(false)

  const columns = [
    { header: 'ID', accessor: (s) => s.id, sortable: true },
    { header: 'Nom', accessor: (s) => s.lastName, sortable: true, render: (s) => `${s.lastName} ${s.firstName}` },
    { header: 'Email', accessor: (s) => s.email, sortable: true },
    { header: 'Filière', accessor: (s) => s.filiere, sortable: true },
    { header: 'Niveau', accessor: (s) => s.niveau, sortable: true },
    { header: 'Moyenne', accessor: (s) => s.moyenne, sortable: true, render: (s) => (
      <span className={`font-semibold ${s.moyenne >= 12 ? 'text-green-600' : s.moyenne >= 10 ? 'text-amber-600' : 'text-red-600'}`}>
        {s.moyenne}/20
      </span>
    )},
    { header: 'Absences', accessor: (s) => s.absences, sortable: true },
    { header: 'Paiement', accessor: (s) => s.paiementStatus, type: 'status', sortable: true },
    { header: 'Statut', accessor: (s) => s.status, type: 'status', sortable: true },
    { header: 'Actions', accessor: (s) => s.id, render: () => (
      <div className="flex items-center gap-2">
        <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"><Eye className="w-4 h-4" /></button>
        <button className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg"><Edit className="w-4 h-4" /></button>
        <button className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
      </div>
    )},
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Étudiants</h1>
          <p className="text-gray-500 mt-1">{mockStudents.length} étudiants enregistrés</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <UserPlus className="w-4 h-4" />
          Ajouter un étudiant
        </button>
      </div>

      <DataTable
        data={mockStudents}
        columns={columns}
        title="Liste des étudiants"
        pageSize={8}
      />

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Nouvel Étudiant</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                  <input type="text" className="input-field" placeholder="Nom" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Prénom</label>
                  <input type="text" className="input-field" placeholder="Prénom" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" className="input-field" placeholder="email@univ.edu" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Filière</label>
                  <select className="input-field">
                    <option>Informatique</option>
                    <option>Mathématiques</option>
                    <option>Physique</option>
                    <option>Chimie</option>
                    <option>Biologie</option>
                    <option>Génie Civil</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Niveau</label>
                  <select className="input-field">
                    <option>L1</option>
                    <option>L2</option>
                    <option>L3</option>
                    <option>M1</option>
                    <option>M2</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date de naissance</label>
                <input type="date" className="input-field" />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="btn-secondary">Annuler</button>
              <button onClick={() => setShowModal(false)} className="btn-primary">Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
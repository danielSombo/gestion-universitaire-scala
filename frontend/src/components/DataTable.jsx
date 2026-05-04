import { useState } from 'react'
import { ChevronLeft, ChevronRight, Search, Filter, Download, ArrowUpDown } from 'lucide-react'

export default function DataTable({
  data,
  columns,
  title,
  searchable = true,
  filterable = true,
  exportable = true,
  pageSize = 10,
  onRowClick = null,
  rowClassName = () => '',
}) {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })
  const [currentPage, setCurrentPage] = useState(1)

  // Filtrage
  const filteredData = searchTerm
    ? data.filter((row) =>
        columns.some((col) => {
          const value = col.accessor(row)
          return value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
        })
      )
    : data

  // Tri
  const sortedData = sortConfig.key
    ? [...filteredData].sort((a, b) => {
        const aVal = sortConfig.key(a)
        const bVal = sortConfig.key(b)
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1
        return 0
      })
    : filteredData

  // Pagination
  const totalPages = Math.ceil(sortedData.length / pageSize)
  const paginatedData = sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  const handleSort = (col) => {
    if (!col.sortable) return
    setSortConfig((prev) => ({
      key: col.accessor,
      direction: prev.key === col.accessor && prev.direction === 'asc' ? 'desc' : 'asc',
    }))
  }

  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-green-100 text-green-700',
      inactive: 'bg-gray-100 text-gray-600',
      pending: 'bg-amber-100 text-amber-700',
      validated: 'bg-green-100 text-green-700',
      rejected: 'bg-red-100 text-red-700',
      paid: 'bg-green-100 text-green-700',
      unpaid: 'bg-red-100 text-red-700',
      justified: 'bg-blue-100 text-blue-700',
      unjustified: 'bg-red-100 text-red-700',
      anomaly: 'bg-red-100 text-red-700',
      valid: 'bg-green-100 text-green-700',
      suspended: 'bg-red-100 text-red-700',
      graduated: 'bg-purple-100 text-purple-700',
      on_leave: 'bg-amber-100 text-amber-700',
    }
    const labelMap = {
      active: 'Actif', inactive: 'Inactif', pending: 'En attente',
      validated: 'Validé', rejected: 'Rejeté', paid: 'Payé',
      unpaid: 'Non payé', justified: 'Justifiée', unjustified: 'Non justifiée',
      anomaly: 'Anomalie', valid: 'Valide', suspended: 'Suspendu',
      graduated: 'Diplômé', on_leave: 'En congé',
    }
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status] || 'bg-gray-100 text-gray-600'}`}>
        {labelMap[status] || status}
      </span>
    )
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <div className="flex items-center gap-3">
          {searchable && (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1) }}
                className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none w-64"
              />
            </div>
          )}
          {filterable && (
            <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filtrer
            </button>
          )}
          {exportable && (
            <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
              <Download className="w-4 h-4" />
              Exporter
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  onClick={() => handleSort(col)}
                  className={`text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider ${col.sortable ? 'cursor-pointer hover:text-gray-700' : ''}`}
                >
                  <div className="flex items-center gap-1">
                    {col.header}
                    {col.sortable && <ArrowUpDown className="w-3 h-3" />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, idx) => (
              <tr
                key={idx}
                onClick={() => onRowClick?.(row)}
                className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${onRowClick ? 'cursor-pointer' : ''} ${rowClassName(row)}`}
              >
                {columns.map((col, colIdx) => (
                  <td key={colIdx} className="py-3 px-4 text-sm text-gray-700">
                    {col.type === 'status'
                      ? getStatusBadge(col.accessor(row))
                      : col.type === 'badge'
                      ? col.accessor(row)
                      : col.render
                      ? col.render(row)
                      : col.accessor(row)}
                  </td>
                ))}
              </tr>
            ))}
            {paginatedData.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="py-8 text-center text-gray-400 text-sm">
                  Aucune donnée trouvée
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Affichage de {(currentPage - 1) * pageSize + 1} à {Math.min(currentPage * pageSize, sortedData.length)} sur {sortedData.length} entrées
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 rounded-lg text-sm font-medium ${currentPage === page ? 'bg-primary-600 text-white' : 'border border-gray-300 hover:bg-gray-50 text-gray-700'}`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
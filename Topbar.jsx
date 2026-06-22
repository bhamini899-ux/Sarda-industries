import { useMemo, useState } from 'react'
import { ChevronUp, ChevronDown, Search } from 'lucide-react'

export default function DataTable({ columns, rows, searchKeys = [], pageSize = 10, emptyText = 'No records found.', toolbar = null, initialQuery = '' }) {
  const [query, setQuery] = useState(initialQuery)
  const [sortKey, setSortKey] = useState(null)
  const [sortDir, setSortDir] = useState('asc')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    if (!query.trim() || searchKeys.length === 0) return rows
    const q = query.toLowerCase()
    return rows.filter((r) => searchKeys.some((k) => String(r[k] ?? '').toLowerCase().includes(q)))
  }, [rows, query, searchKeys])

  const sorted = useMemo(() => {
    if (!sortKey) return filtered
    return [...filtered].sort((a, b) => {
      const av = a[sortKey]; const bv = b[sortKey]
      if (typeof av === 'number' && typeof bv === 'number') return sortDir === 'asc' ? av - bv : bv - av
      return sortDir === 'asc'
        ? String(av ?? '').localeCompare(String(bv ?? ''))
        : String(bv ?? '').localeCompare(String(av ?? ''))
    })
  }, [filtered, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const pageRows = sorted.slice((page - 1) * pageSize, page * pageSize)

  function toggleSort(key) {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else { setSortKey(key); setSortDir('asc') }
    setPage(1)
  }

  return (
    <div>
      {(searchKeys.length > 0 || toolbar) && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          {searchKeys.length > 0 ? (
            <div className="relative w-full sm:w-72">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-300" />
              <input
                value={query}
                onChange={(e) => { setQuery(e.target.value); setPage(1) }}
                placeholder="Search..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-ink-200 bg-white text-sm focus:border-gold-400 focus:ring-2 focus:ring-gold-100 outline-none transition-all"
              />
            </div>
          ) : <div />}
          {toolbar}
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-ink-100 bg-white shadow-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ink-100 bg-ink-50/60">
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => col.sortable !== false && toggleSort(col.key)}
                  className={`text-left px-4 py-3 font-medium text-ink-500 text-xs uppercase tracking-wide whitespace-nowrap ${col.sortable !== false ? 'cursor-pointer select-none hover:text-ink-800' : ''}`}
                >
                  <span className="inline-flex items-center gap-1">
                    {col.label}
                    {sortKey === col.key && (sortDir === 'asc' ? <ChevronUp size={13} /> : <ChevronDown size={13} />)}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="text-center py-12 text-ink-400 text-sm">{emptyText}</td>
              </tr>
            )}
            {pageRows.map((row, i) => (
              <tr key={row.id ?? i} className="border-b border-ink-50 last:border-0 hover:bg-canvas/60 transition-colors">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3 align-middle whitespace-nowrap">
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 text-sm text-ink-500">
          <span>Page {page} of {totalPages} &middot; {sorted.length} records</span>
          <div className="flex gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-lg border border-ink-200 disabled:opacity-40 hover:bg-ink-50"
            >Previous</button>
            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1.5 rounded-lg border border-ink-200 disabled:opacity-40 hover:bg-ink-50"
            >Next</button>
          </div>
        </div>
      )}
    </div>
  )
}

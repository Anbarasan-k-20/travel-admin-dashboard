import React, { useMemo, useState } from 'react'
import { Pagination } from './Pagination'

export function DataTable({ data, columns, searchableKeys = [], pageSize = 5 }){
  const [query, setQuery] = useState('')
  const [sortKey, setSortKey] = useState(null)
  const [sortDir, setSortDir] = useState('asc')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = !q ? data : data.filter(row => searchableKeys.some(k => String(row[k] ?? '').toLowerCase().includes(q)))
    if (sortKey) {
      list = [...list].sort((a,b) => {
        const av = a[sortKey]; const bv = b[sortKey]
        if (av == null) return 1
        if (bv == null) return -1
        if (av < bv) return sortDir === 'asc' ? -1 : 1
        if (av > bv) return sortDir === 'asc' ? 1 : -1
        return 0
      })
    }
    return list
  }, [data, query, sortKey, sortDir, searchableKeys])

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const start = (page - 1) * pageSize
  const current = filtered.slice(start, start + pageSize)

  function onSort(col) {
    if (!col.sortable) return
    if (sortKey === col.key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    else { setSortKey(col.key); setSortDir('asc') }
  }

  return (
    <div className="rounded-2xl border bg-white dark:bg-gray-800 shadow-sm overflow-hidden">
      <div className="p-3 border-b flex items-center gap-2">
        <input aria-label="Search" placeholder="Search..." className="w-full md:w-64 px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700" value={query} onChange={e => { setQuery(e.target.value); setPage(1) }} />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left bg-gray-50 dark:bg-gray-900/30">
              {columns.map(col => (
                <th key={String(col.key)} scope="col" className="px-4 py-3 select-none">
                  <button className="inline-flex items-center gap-1" onClick={() => onSort(col)} aria-label={col.sortable ? `Sort by ${col.header}` : undefined}>
                    {col.header}
                    {sortKey === col.key && (sortDir === 'asc' ? ' ▲' : ' ▼')}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {current.length === 0 ? (
              <tr><td colSpan={columns.length} className="px-4 py-10 text-center text-gray-500">No results</td></tr>
            ) : current.map((row, i) => (
              <tr key={i} className="border-t border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/60">
                {columns.map(col => (
                  <td key={String(col.key)} className="px-4 py-3">
                    {col.render ? col.render(row) : String(row[col.key])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-3"><Pagination page={page} pageCount={pageCount} setPage={setPage} /></div>
    </div>
  )
}

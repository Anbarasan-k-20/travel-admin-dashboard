import React from 'react'
export function Pagination({ page, pageCount, setPage }){
  return (
    <div className="flex items-center justify-between py-3 text-sm">
      <button className="px-3 py-2 rounded-xl border disabled:opacity-50" onClick={() => setPage(Math.max(1, page - 1))} disabled={page <= 1}>Prev</button>
      <span className="px-2">Page {page} / {pageCount}</span>
      <button className="px-3 py-2 rounded-xl border disabled:opacity-50" onClick={() => setPage(Math.min(pageCount, page + 1))} disabled={page >= pageCount}>Next</button>
    </div>
  )
}

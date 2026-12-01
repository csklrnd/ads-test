const DEFAULT_PAGE_SIZES = new Array(25, 50, 100, 250)

interface PaginationProps {
  currentPage: number
  totalItems: number
  pageSize: number
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
  pageSizeOptions?: number[]
}

export function Pagination({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = DEFAULT_PAGE_SIZES,
}: PaginationProps) {
  if (totalItems === 0) return null

  const totalPages = Math.ceil(totalItems / pageSize)
  const startIndex = (currentPage - 1) * pageSize
  const endIndex = Math.min(startIndex + pageSize, totalItems)

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-200 bg-gray-50 px-6 py-3 text-sm text-gray-700">
      <div className="flex items-center gap-4">
        <span>
          Összesen: <strong>{totalItems.toLocaleString('hu-HU')}</strong> sor (
          {startIndex + 1}–{endIndex})
        </span>
        <select
          value={pageSize}
          onChange={(e) => {
            onPageSizeChange(Number(e.target.value))
            onPageChange(1)
          }}
          className="rounded border border-gray-300 bg-white px-2 py-1 text-sm focus:border-blue-500 focus:outline-none"
        >
          {pageSizeOptions.map((size) => (
            <option key={size} value={size}>
              {size} / oldal
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="rounded border border-gray-300 bg-white px-2.5 py-1 hover:bg-gray-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          title="Első oldal"
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="rounded border border-gray-300 bg-white px-3 py-1 hover:bg-gray-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          Előző
        </button>
        <span className="px-3 font-medium">
          {currentPage} / {totalPages}
        </span>
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="rounded border border-gray-300 bg-white px-3 py-1 hover:bg-gray-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          Következő
        </button>
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="rounded border border-gray-300 bg-white px-2.5 py-1 hover:bg-gray-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          title="Utolsó oldal"
        >
          »
        </button>
      </div>
    </div>
  )
}

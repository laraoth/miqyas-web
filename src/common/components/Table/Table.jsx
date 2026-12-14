import { cn } from '../../utils/cn.js'
import Button from '../Button/Button.jsx'

function TableSkeleton({ columns, rows = 5 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <tr key={`skeleton-row-${rowIndex}`}>
          {columns.map((column) => (
            <td key={`skeleton-${rowIndex}-${column.key}`} className="px-4 py-3">
              <div className="h-4 animate-pulse rounded-md bg-bg-muted" />
            </td>
          ))}
        </tr>
      ))}
    </>
  )
}

function TableEmptyState({ message, icon, colSpan }) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-4 py-12 text-center">
        <div className="flex flex-col items-center gap-2">
          {icon && (
            <span className="text-ink-muted" aria-hidden="true">
              {icon}
            </span>
          )}
          <p className="text-body-sm text-ink-secondary">{message}</p>
        </div>
      </td>
    </tr>
  )
}

function getCellValue(row, column) {
  if (column.render) {
    return column.render(row)
  }

  if (column.accessor) {
    return typeof column.accessor === 'function'
      ? column.accessor(row)
      : row[column.accessor]
  }

  return row[column.key]
}

export default function Table({
  columns = [],
  data = [],
  loading = false,
  emptyMessage = 'No data available',
  emptyIcon,
  skeletonRows = 5,
  className,
  tableClassName,
  rowKey = 'id',
  onRowClick,
  getRowKey,
}) {
  const resolveRowKey = (row, index) => {
    if (getRowKey) return getRowKey(row, index)
    if (typeof rowKey === 'function') return rowKey(row, index)
    return row[rowKey] ?? index
  }

  const showEmpty = !loading && data.length === 0

  return (
    <div
      className={cn(
        'overflow-hidden rounded-lg border border-border bg-bg-surface shadow-sm',
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table className={cn('w-full min-w-full border-collapse', tableClassName)}>
          <thead>
            <tr className="border-b border-border bg-bg-subtle">
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    'px-4 py-3 text-start text-label font-medium text-ink-secondary',
                    column.headerClassName,
                  )}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {loading && <TableSkeleton columns={columns} rows={skeletonRows} />}

            {showEmpty && (
              <TableEmptyState
                message={emptyMessage}
                icon={emptyIcon}
                colSpan={columns.length}
              />
            )}

            {!loading &&
              data.map((row, index) => (
                <tr
                  key={resolveRowKey(row, index)}
                  onClick={onRowClick ? () => onRowClick(row, index) : undefined}
                  className={cn(
                    'transition-colors duration-base hover:bg-bg-muted/50',
                    onRowClick && 'cursor-pointer',
                  )}
                >
                  {columns.map((column) => (
                    <td
                      key={`${resolveRowKey(row, index)}-${column.key}`}
                      className={cn(
                        'px-4 py-3 text-body-sm text-ink-primary',
                        column.className,
                      )}
                    >
                      {getCellValue(row, column)}
                    </td>
                  ))}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function TablePagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  pageSize,
  pageSizeOptions = [10, 25, 50],
  onPageSizeChange,
  totalItems,
  className,
}) {
  const canGoPrev = currentPage > 1
  const canGoNext = currentPage < totalPages

  const handlePrev = () => {
    if (canGoPrev && onPageChange) onPageChange(currentPage - 1)
  }

  const handleNext = () => {
    if (canGoNext && onPageChange) onPageChange(currentPage + 1)
  }

  return (
    <div
      className={cn(
        'flex flex-col gap-3 border-t border-border-subtle bg-bg-surface px-4 py-3',
        'sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      <div className="text-body-sm text-ink-secondary">
        {totalItems !== undefined && (
          <span>
            {totalItems} {totalItems === 1 ? 'item' : 'items'}
          </span>
        )}
        {totalItems !== undefined && totalPages > 0 && (
          <span className="mx-2 text-ink-muted">·</span>
        )}
        {totalPages > 0 && (
          <span>
            Page {currentPage} of {totalPages}
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {onPageSizeChange && pageSize !== undefined && (
          <label className="flex items-center gap-2 text-body-sm text-ink-secondary">
            <span>Rows</span>
            <select
              value={pageSize}
              onChange={(event) => onPageSizeChange(Number(event.target.value))}
              className={cn(
                'rounded-md border border-border bg-bg-surface px-2 py-1.5 text-body-sm text-ink-primary',
                'focus:outline-none focus:ring-2 focus:ring-border-focus',
              )}
            >
              {pageSizeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        )}

        <Button
          variant="outline"
          size="sm"
          disabled={!canGoPrev}
          onClick={handlePrev}
          aria-label="Previous page"
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={!canGoNext}
          onClick={handleNext}
          aria-label="Next page"
        >
          Next
        </Button>
      </div>
    </div>
  )
}

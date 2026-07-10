import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search as SearchIcon, Inbox } from "lucide-react";
import EmptyState from "../ui/EmptyState";

const PAGE_SIZE = 7;

export default function DataTable({
  columns,
  data,
  searchValue,
  onSearchChange,
  searchPlaceholder = "Cari...",
  filters,
  getRowId = (row) => row.id,
  emptyTitle = "Belum ada data",
  emptyDescription = "Data yang kamu tambahkan akan muncul di sini.",
  emptyIcon = Inbox,
  toolbarRight,
}) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(data.length / PAGE_SIZE));
  const pageSafe = Math.min(page, totalPages);
  const paginated = useMemo(
    () => data.slice((pageSafe - 1) * PAGE_SIZE, pageSafe * PAGE_SIZE),
    [data, pageSafe]
  );

  return (
    <div className="rounded-xl2 border border-ink-100 bg-white shadow-card">
      <div className="flex flex-col gap-3 border-b border-ink-100 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-64">
            <SearchIcon size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              value={searchValue}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setPage(1);
              }}
              placeholder={searchPlaceholder}
              className="h-9 w-full rounded-lg border border-ink-200 bg-white pl-9 pr-3 text-[13px] placeholder:text-ink-400 focus-visible:outline-none focus-visible:shadow-focus"
            />
          </div>
          {filters}
        </div>
        {toolbarRight}
      </div>

      {data.length === 0 ? (
        <EmptyState icon={emptyIcon} title={emptyTitle} description={emptyDescription} />
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-[13.5px]">
              <thead>
                <tr className="border-b border-ink-100 text-[12px] uppercase tracking-wide text-ink-400">
                  {columns.map((col) => (
                    <th key={col.key} className={`px-4 py-3 font-medium ${col.headClassName || ""}`}>
                      {col.header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginated.map((row) => (
                  <tr key={getRowId(row)} className="border-b border-ink-50 last:border-0 hover:bg-ink-50/60">
                    {columns.map((col) => (
                      <td key={col.key} className={`px-4 py-3 align-middle text-ink-700 ${col.cellClassName || ""}`}>
                        {col.render ? col.render(row) : row[col.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between px-4 py-3">
            <p className="text-[12.5px] text-ink-400">
              Menampilkan <span className="font-medium text-ink-600">{paginated.length}</span> dari{" "}
              <span className="font-medium text-ink-600">{data.length}</span> data
            </p>
            {totalPages > 1 && (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={pageSafe === 1}
                  className="flex h-7 w-7 items-center justify-center rounded-md text-ink-500 hover:bg-ink-100 disabled:opacity-40"
                  aria-label="Halaman sebelumnya"
                >
                  <ChevronLeft size={15} />
                </button>
                <span className="px-1.5 text-[12.5px] text-ink-500">
                  {pageSafe} / {totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={pageSafe === totalPages}
                  className="flex h-7 w-7 items-center justify-center rounded-md text-ink-500 hover:bg-ink-100 disabled:opacity-40"
                  aria-label="Halaman berikutnya"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

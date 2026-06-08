import { cn } from "@/lib/utils";

interface Column<T> {
  header: string;
  accessor: keyof T | ((row: T) => React.ReactNode);
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyField: keyof T;
  className?: string;
}

export function DataTable<T>({
  columns,
  data,
  keyField,
  className,
}: DataTableProps<T>) {
  return (
    <div className={cn("rounded-xl border overflow-hidden", className)}>
      <table className="w-full text-sm">
        <thead className="bg-muted/50">
          <tr>
            {columns.map((col) => (
              <th
                key={String(col.header)}
                className={cn(
                  "text-left px-4 py-3 font-medium text-muted-foreground",
                  col.className
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr
              key={String(row[keyField])}
              className="border-t hover:bg-muted/30 transition-colors"
            >
              {columns.map((col) => (
                <td
                  key={String(col.header)}
                  className={cn("px-4 py-3", col.className)}
                >
                  {typeof col.accessor === "function"
                    ? col.accessor(row)
                    : String(row[col.accessor] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
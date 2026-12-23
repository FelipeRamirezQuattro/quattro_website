import type { Table } from "@/data/pfsConnect";

// A real <table> (headers, scope, caption) that restyles into stacked
// label/value cards on phones. See .pc-table in globals.css.
export default function ResponsiveTable({ table }: { table: Table }) {
  return (
    <div className="rounded-2xl border border-pfs-border-light bg-white overflow-hidden sm:shadow-sm">
      <table className="pc-table text-pfs-text-muted">
        <caption>{table.caption}</caption>
        <thead>
          <tr>
            {table.headers.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row[0]}>
              <th scope="row">{row[0]}</th>
              {row.slice(1).map((cell, i) => (
                <td key={i} data-label={table.headers[i + 1]}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

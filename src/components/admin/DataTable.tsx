"use client";

import React from 'react';

interface Column<T> {
  header: string;
  accessor: keyof T;
  // optional custom render function for cell content
  render?: (value: any, row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
}

export default function DataTable<T extends Record<string, any>>({ columns, data }: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-md border border-primary-accent/30 bg-charcoal/60 backdrop-blur-sm">
      <table className="min-w-full">
        <thead className="bg-charcoal/80">
          <tr>
            {columns.map((col) => (
              <th key={String(col.accessor)} className="px-4 py-2 text-left text-white/70">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-t border-primary-accent/20 hover:bg-charcoal/70 transition-colors">
              {columns.map((col) => (
                <td key={String(col.accessor)} className="px-4 py-2 text-white">
                  {col.render ? col.render(row[col.accessor], row) : String(row[col.accessor])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

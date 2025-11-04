"use client"

interface TableProps {
  headers: string[]
  rows: any[]
  onEdit: (item: any) => void
  onDelete: (id: number) => void
  isLoading: boolean
}

export default function Table({ headers, rows, onEdit, onDelete, isLoading }: TableProps) {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (rows.length === 0) {
    return <div className="text-center py-8 text-gray-500">No records found</div>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full bg-white shadow rounded-lg">
        <thead className="bg-gray-100 border-b">
          <tr>
            {headers.map((header) => (
              <th key={header} className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                {header}
              </th>
            ))}
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-b hover:bg-gray-50">
              {headers.map((header) => (
                <td key={header} className="px-6 py-4 text-sm text-gray-700">
                  {row[header.toLowerCase().replace(/\s+/g, "_")] || row[header.toLowerCase()]}
                </td>
              ))}
              <td className="px-6 py-4 text-sm space-x-2">
                <button
                  onClick={() => onEdit(row)}
                  className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    if (confirm("Are you sure you want to delete this record?")) {
                      onDelete(row.id)
                    }
                  }}
                  className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

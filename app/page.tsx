import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="container py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Invoice System</h1>
          <p className="text-lg text-gray-600">Manage your invoices, billings, and quotations with ease</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/invoice" className="block">
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition transform hover:scale-105 cursor-pointer">
              <div className="text-4xl mb-4">📄</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Invoices</h2>
              <p className="text-gray-600">Create and manage invoices for your clients</p>
            </div>
          </Link>

          <Link href="/billing" className="block">
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition transform hover:scale-105 cursor-pointer">
              <div className="text-4xl mb-4">💳</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Billings</h2>
              <p className="text-gray-600">Organize and track billing information</p>
            </div>
          </Link>

          <Link href="/quotation" className="block">
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition transform hover:scale-105 cursor-pointer">
              <div className="text-4xl mb-4">🎯</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Quotations</h2>
              <p className="text-gray-600">Generate and manage quotations easily</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}

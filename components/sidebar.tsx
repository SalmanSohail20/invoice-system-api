"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Sidebar() {
  const pathname = usePathname()

  const navItems = [
    { href: "/invoice", label: "Invoices" },
    { href: "/billing", label: "Billings" },
    { href: "/quotation", label: "Quotations" },
  ]

  return (
    <aside className="w-64 bg-blue-600 text-white shadow-lg">
      <div className="p-6">
        <h1 className="text-2xl font-bold">Invoice System</h1>
      </div>
      <nav className="mt-8">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`block px-6 py-3 transition-colors ${
              pathname === item.href ? "bg-blue-700 border-l-4 border-white" : "hover:bg-blue-500"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}

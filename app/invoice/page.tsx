"use client"

import { useState, useEffect } from "react"
import Table from "@/components/table"
import ModalForm from "@/components/modal-form"
import Toast from "@/components/toast"
import { apiService } from "@/services/api"

export default function InvoicePage() {
  const [invoices, setInvoices] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedInvoice, setSelectedInvoice] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null)

  useEffect(() => {
    fetchInvoices()
  }, [])

  const fetchInvoices = async () => {
    setIsLoading(true)
    try {
      const data = await apiService.getInvoices()
      setInvoices(data)
    } catch (error) {
      setToast({ message: "Failed to load invoices", type: "error" })
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddNew = () => {
    setSelectedInvoice(null)
    setIsModalOpen(true)
  }

  const handleEdit = (invoice: any) => {
    setSelectedInvoice(invoice)
    setIsModalOpen(true)
  }

  const handleDelete = async (id: number) => {
    try {
      await apiService.deleteInvoice(id)
      setInvoices(invoices.filter((inv) => inv.id !== id))
      setToast({ message: "Invoice deleted successfully", type: "success" })
    } catch (error) {
      setToast({ message: "Failed to delete invoice", type: "error" })
    }
  }

  const handleSubmit = async (data: any) => {
    try {
      if (data.id) {
        await apiService.updateInvoice(data)
        setInvoices(invoices.map((inv) => (inv.id === data.id ? data : inv)))
        setToast({ message: "Invoice updated successfully", type: "success" })
      } else {
        const result = await apiService.createInvoice({
          invoice_number: data.invoice_number,
          description: data.description,
          qty: data.qty,
          price: data.price,
        })
        await fetchInvoices()
        setToast({ message: "Invoice created successfully", type: "success" })
      }
      setIsModalOpen(false)
      setSelectedInvoice(null)
    } catch (error) {
      setToast({ message: "Operation failed", type: "error" })
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Invoices</h1>
        <button
          onClick={handleAddNew}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Add New Invoice
        </button>
      </div>

      <Table
        headers={["ID", "Invoice Number", "Description", "Qty", "Price", "Total"]}
        rows={invoices}
        onEdit={handleEdit}
        onDelete={handleDelete}
        isLoading={isLoading}
      />

      <ModalForm
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedInvoice(null)
        }}
        onSubmit={handleSubmit}
        initialData={selectedInvoice}
        title={selectedInvoice ? "Edit Invoice" : "Add New Invoice"}
        numberField="invoice_number"
        isLoading={isLoading}
      />

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}

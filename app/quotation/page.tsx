"use client"

import { useState, useEffect } from "react"
import Table from "@/components/table"
import ModalForm from "@/components/modal-form"
import Toast from "@/components/toast"
import { apiService } from "@/services/api"

export default function QuotationPage() {
  const [quotations, setQuotations] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedQuotation, setSelectedQuotation] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null)

  useEffect(() => {
    fetchQuotations()
  }, [])

  const fetchQuotations = async () => {
    setIsLoading(true)
    try {
      const data = await apiService.getQuotations()
      setQuotations(data)
    } catch (error) {
      setToast({ message: "Failed to load quotations", type: "error" })
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddNew = () => {
    setSelectedQuotation(null)
    setIsModalOpen(true)
  }

  const handleEdit = (quotation: any) => {
    setSelectedQuotation(quotation)
    setIsModalOpen(true)
  }

  const handleDelete = async (id: number) => {
    try {
      await apiService.deleteQuotation(id)
      setQuotations(quotations.filter((quot) => quot.id !== id))
      setToast({ message: "Quotation deleted successfully", type: "success" })
    } catch (error) {
      setToast({ message: "Failed to delete quotation", type: "error" })
    }
  }

  const handleSubmit = async (data: any) => {
    try {
      if (data.id) {
        await apiService.updateQuotation(data)
        setQuotations(quotations.map((quot) => (quot.id === data.id ? data : quot)))
        setToast({ message: "Quotation updated successfully", type: "success" })
      } else {
        const result = await apiService.createQuotation({
          quotation_number: data.quotation_number,
          description: data.description,
          qty: data.qty,
          price: data.price,
        })
        await fetchQuotations()
        setToast({ message: "Quotation created successfully", type: "success" })
      }
      setIsModalOpen(false)
      setSelectedQuotation(null)
    } catch (error) {
      setToast({ message: "Operation failed", type: "error" })
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Quotations</h1>
        <button
          onClick={handleAddNew}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Add New Quotation
        </button>
      </div>

      <Table
        headers={["ID", "Quotation Number", "Description", "Qty", "Price", "Total"]}
        rows={quotations}
        onEdit={handleEdit}
        onDelete={handleDelete}
        isLoading={isLoading}
      />

      <ModalForm
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedQuotation(null)
        }}
        onSubmit={handleSubmit}
        initialData={selectedQuotation}
        title={selectedQuotation ? "Edit Quotation" : "Add New Quotation"}
        numberField="quotation_number"
        isLoading={isLoading}
      />

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}

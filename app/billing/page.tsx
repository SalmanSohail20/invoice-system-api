"use client"

import { useState, useEffect } from "react"
import Table from "@/components/table"
import ModalForm from "@/components/modal-form"
import Toast from "@/components/toast"
import { apiService } from "@/services/api"

export default function BillingPage() {
  const [billings, setBillings] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedBilling, setSelectedBilling] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null)

  useEffect(() => {
    fetchBillings()
  }, [])

  const fetchBillings = async () => {
    setIsLoading(true)
    try {
      const data = await apiService.getBillings()
      setBillings(data)
    } catch (error) {
      setToast({ message: "Failed to load billings", type: "error" })
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddNew = () => {
    setSelectedBilling(null)
    setIsModalOpen(true)
  }

  const handleEdit = (billing: any) => {
    setSelectedBilling(billing)
    setIsModalOpen(true)
  }

  const handleDelete = async (id: number) => {
    try {
      await apiService.deleteBilling(id)
      setBillings(billings.filter((bill) => bill.id !== id))
      setToast({ message: "Billing deleted successfully", type: "success" })
    } catch (error) {
      setToast({ message: "Failed to delete billing", type: "error" })
    }
  }

  const handleSubmit = async (data: any) => {
    try {
      if (data.id) {
        await apiService.updateBilling(data)
        setBillings(billings.map((bill) => (bill.id === data.id ? data : bill)))
        setToast({ message: "Billing updated successfully", type: "success" })
      } else {
        const result = await apiService.createBilling({
          billing_number: data.billing_number,
          description: data.description,
          qty: data.qty,
          price: data.price,
        })
        await fetchBillings()
        setToast({ message: "Billing created successfully", type: "success" })
      }
      setIsModalOpen(false)
      setSelectedBilling(null)
    } catch (error) {
      setToast({ message: "Operation failed", type: "error" })
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Billings</h1>
        <button
          onClick={handleAddNew}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Add New Billing
        </button>
      </div>

      <Table
        headers={["ID", "Billing Number", "Description", "Qty", "Price", "Total"]}
        rows={billings}
        onEdit={handleEdit}
        onDelete={handleDelete}
        isLoading={isLoading}
      />

      <ModalForm
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedBilling(null)
        }}
        onSubmit={handleSubmit}
        initialData={selectedBilling}
        title={selectedBilling ? "Edit Billing" : "Add New Billing"}
        numberField="billing_number"
        isLoading={isLoading}
      />

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}

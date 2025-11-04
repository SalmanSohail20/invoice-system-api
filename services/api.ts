const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://yourdomain.com/api"

export const apiService = {
  // Invoice endpoints
  async getInvoices() {
    const response = await fetch(`${API_BASE_URL}/invoice.php`)
    if (!response.ok) throw new Error("Failed to fetch invoices")
    return response.json()
  },

  async createInvoice(data: any) {
    const response = await fetch(`${API_BASE_URL}/invoice.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error("Failed to create invoice")
    return response.json()
  },

  async updateInvoice(data: any) {
    const response = await fetch(`${API_BASE_URL}/invoice.php`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error("Failed to update invoice")
    return response.json()
  },

  async deleteInvoice(id: number) {
    const response = await fetch(`${API_BASE_URL}/invoice.php`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    })
    if (!response.ok) throw new Error("Failed to delete invoice")
    return response.json()
  },

  // Billing endpoints
  async getBillings() {
    const response = await fetch(`${API_BASE_URL}/billing.php`)
    if (!response.ok) throw new Error("Failed to fetch billings")
    return response.json()
  },

  async createBilling(data: any) {
    const response = await fetch(`${API_BASE_URL}/billing.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error("Failed to create billing")
    return response.json()
  },

  async updateBilling(data: any) {
    const response = await fetch(`${API_BASE_URL}/billing.php`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error("Failed to update billing")
    return response.json()
  },

  async deleteBilling(id: number) {
    const response = await fetch(`${API_BASE_URL}/billing.php`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    })
    if (!response.ok) throw new Error("Failed to delete billing")
    return response.json()
  },

  // Quotation endpoints
  async getQuotations() {
    const response = await fetch(`${API_BASE_URL}/quotation.php`)
    if (!response.ok) throw new Error("Failed to fetch quotations")
    return response.json()
  },

  async createQuotation(data: any) {
    const response = await fetch(`${API_BASE_URL}/quotation.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error("Failed to create quotation")
    return response.json()
  },

  async updateQuotation(data: any) {
    const response = await fetch(`${API_BASE_URL}/quotation.php`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error("Failed to update quotation")
    return response.json()
  },

  async deleteQuotation(id: number) {
    const response = await fetch(`${API_BASE_URL}/quotation.php`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    })
    if (!response.ok) throw new Error("Failed to delete quotation")
    return response.json()
  },
}

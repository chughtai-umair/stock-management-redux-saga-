export interface Purchase {
  id: number;
  productId: number;
  productName: string;
  supplierId: number;
  supplierName: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  purchaseDate: string;
  status: "pending" | "completed" | "cancelled";
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePurchaseData {
  productId: number;
  productName: string;
  supplierId: number;
  supplierName: string;
  quantity: number;
  unitPrice: number;
  notes?: string;
}

export interface Supplier {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  company: string;
}

export interface PurchaseResponse {
  purchases: Purchase[];
  total: number;
  skip: number;
  limit: number;
}

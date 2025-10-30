import axios from "axios";
import type {
  Purchase,
  CreatePurchaseData,
  Supplier,
  PurchaseResponse,
} from "../types/purchase";

const API_URL = "https://dummyjson.com";
const PURCHASES_STORAGE_KEY = "stockManagement_purchases";

// Local storage helper functions
const getPurchasesFromStorage = (): Purchase[] => {
  try {
    const stored = localStorage.getItem(PURCHASES_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const savePurchasesToStorage = (purchases: Purchase[]): void => {
  try {
    localStorage.setItem(PURCHASES_STORAGE_KEY, JSON.stringify(purchases));
  } catch (error) {
    console.error("Failed to save purchases to storage:", error);
  }
};

const generateSamplePurchases = async (): Promise<Purchase[]> => {
  try {
    // Generate some sample purchases on first load
    const response = await axios.get(`${API_URL}/users?limit=10`);

    const samplePurchases: Purchase[] = response.data.users
      .slice(0, 5)
      .map((user: any, index: number) => ({
        id: Date.now() + index,
        productId: Math.floor(Math.random() * 20) + 1,
        productName: `Product ${Math.floor(Math.random() * 20) + 1}`,
        supplierId: user.id,
        supplierName: `${user.firstName} ${user.lastName}`,
        quantity: Math.floor(Math.random() * 50) + 1,
        unitPrice: Math.floor(Math.random() * 500) + 50,
        totalAmount: 0, // Will be calculated
        purchaseDate: new Date(
          Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000
        ).toISOString(),
        status: ["pending", "completed"][Math.floor(Math.random() * 2)] as
          | "pending"
          | "completed",
        notes: `Sample purchase order #${1000 + index}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }));

    // Calculate total amount
    samplePurchases.forEach((purchase) => {
      purchase.totalAmount = purchase.quantity * purchase.unitPrice;
    });

    return samplePurchases;
  } catch {
    return [];
  }
};

export const purchaseService = {
  getPurchases: async (): Promise<PurchaseResponse> => {
    try {
      let purchases = getPurchasesFromStorage();

      // If no purchases in storage, generate some sample data
      if (purchases.length === 0) {
        purchases = await generateSamplePurchases();
        savePurchasesToStorage(purchases);
      }

      // Sort by creation date (newest first)
      purchases.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );

      return {
        purchases,
        total: purchases.length,
        skip: 0,
        limit: purchases.length,
      };
    } catch (error: any) {
      throw new Error("Failed to fetch purchases");
    }
  },

  getPurchase: async (id: number): Promise<Purchase> => {
    try {
      // Simulate single purchase fetch
      const purchases = await purchaseService.getPurchases();
      const purchase = purchases.purchases.find((p) => p.id === id);
      if (!purchase) {
        throw new Error("Purchase not found");
      }
      return purchase;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch purchase"
      );
    }
  },
  createPurchase: async (data: CreatePurchaseData): Promise<Purchase> => {
    try {
      const purchases = getPurchasesFromStorage();

      const newPurchase: Purchase = {
        id: Date.now(),
        ...data,
        totalAmount: data.quantity * data.unitPrice,
        purchaseDate: new Date().toISOString(),
        status: "pending",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      purchases.unshift(newPurchase);
      savePurchasesToStorage(purchases);

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      return newPurchase;
    } catch (error: any) {
      throw new Error("Failed to create purchase");
    }
  },

  updatePurchase: async (
    id: number,
    data: Partial<Purchase>
  ): Promise<Purchase> => {
    try {
      // Simulate purchase update
      const purchase = await purchaseService.getPurchase(id);
      const updatedPurchase: Purchase = {
        ...purchase,
        ...data,
        updatedAt: new Date().toISOString(),
      };

      // Recalculate total if quantity or unit price changed
      if (data.quantity || data.unitPrice) {
        updatedPurchase.totalAmount =
          updatedPurchase.quantity * updatedPurchase.unitPrice;
      }

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      return updatedPurchase;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || "Failed to update purchase"
      );
    }
  },
  deletePurchase: async (id: number): Promise<void> => {
    try {
      const purchases = getPurchasesFromStorage();
      const filteredPurchases = purchases.filter((p) => p.id !== id);
      savePurchasesToStorage(filteredPurchases);

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));
    } catch (error: any) {
      throw new Error("Failed to delete purchase");
    }
  },

  getSuppliers: async (): Promise<Supplier[]> => {
    try {
      // Use DummyJSON users as suppliers
      const response = await axios.get(`${API_URL}/users?limit=10`);

      const suppliers: Supplier[] = response.data.users.map((user: any) => ({
        id: user.id,
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
        phone: user.phone,
        address: `${user.address.address}, ${user.address.city}`,
        company: user.company.name,
      }));

      return suppliers;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch suppliers"
      );
    }
  },
};

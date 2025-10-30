// src/api/stockDBService.ts
export interface StockTransaction {
  id: number;
  productId: number;
  productName: string;
  type: "in" | "out";
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  supplierName?: string;
  customerName?: string;
  notes?: string;
  transactionDate: string;
  createdAt: string;
}

export interface StockSummary {
  productId: number;
  productName: string;
  totalIn: number;
  totalOut: number;
  currentStock: number;
  averagePrice: number;
}

// IndexedDB setup
const DB_NAME = "StockDB";
const STORE_NAME = "transactions";
const VERSION = 1;

export class StockDBService {
  private db: IDBDatabase | null = null;

  async init() {
    return new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, VERSION);

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, {
            keyPath: "id",
            autoIncrement: true,
          });
        }
      };

      request.onsuccess = () => {
        this.db = request.result;
        resolve(this.db);
      };

      request.onerror = () => reject(request.error);
    });
  }

  private async getStore(mode: IDBTransactionMode) {
    if (!this.db) {
      await this.init();
    }
    const tx = this.db!.transaction(STORE_NAME, mode);
    return tx.objectStore(STORE_NAME);
  }

  // ✅ Get all transactions
  async getAllStockTransactions(): Promise<StockTransaction[]> {
    const store = await this.getStore("readonly");
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result as StockTransaction[]);
      request.onerror = () => reject(request.error);
    });
  }

  // ✅ Add new transaction
  async addStockTransaction(
    transaction: Omit<StockTransaction, "id" | "createdAt">
  ): Promise<StockTransaction> {
    const store = await this.getStore("readwrite");
    const newTransaction: StockTransaction = {
      ...transaction,
      createdAt: new Date().toISOString(),
      id: Date.now(),
    };
    return new Promise((resolve, reject) => {
      const request = store.add(newTransaction);
      request.onsuccess = () => resolve(newTransaction);
      request.onerror = () => reject(request.error);
    });
  }

  // ✅ Delete transaction by ID
  async deleteStockTransaction(id: number): Promise<void> {
    const store = await this.getStore("readwrite");
    return new Promise((resolve, reject) => {
      const request = store.delete(id);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  // ✅ Generate stock summary
  async getStockSummary(): Promise<StockSummary[]> {
    const transactions = await this.getAllStockTransactions();
    const summaryMap = new Map<number, StockSummary>();

    for (const t of transactions) {
      if (!summaryMap.has(t.productId)) {
        summaryMap.set(t.productId, {
          productId: t.productId,
          productName: t.productName,
          totalIn: 0,
          totalOut: 0,
          currentStock: 0,
          averagePrice: 0,
        });
      }
      const item = summaryMap.get(t.productId)!;
      if (t.type === "in") {
        item.totalIn += t.quantity;
      } else {
        item.totalOut += t.quantity;
      }
      item.currentStock = item.totalIn - item.totalOut;
      // Fix averagePrice calculation: average of all stock in unit prices
      const inTransactions = transactions.filter(
        (tx) => tx.productId === t.productId && tx.type === "in"
      );
      item.averagePrice =
        inTransactions.length > 0
          ? inTransactions.reduce((acc, tx) => acc + tx.unitPrice, 0) /
            inTransactions.length
          : 0;
    }

    return Array.from(summaryMap.values());
  }
}

export const stockDBService = new StockDBService();

import type { Purchase, Supplier } from "../../types/purchase";

export interface PurchaseState {
  purchases: Purchase[];
  suppliers: Supplier[];
  total: number;
  loading: boolean;
  error: string | null;
}

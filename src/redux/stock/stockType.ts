import type { StockTransaction, StockSummary } from "../../api/stockDBService";

export interface StockState {
  transactions: StockTransaction[];
  stockSummary: StockSummary[];
  loading: boolean;
  error: string | null;
}

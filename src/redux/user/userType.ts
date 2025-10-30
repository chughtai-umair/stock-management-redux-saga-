import type { User } from "../../types";

export interface UserState {
  users: User[];
  total: number;
  loading: boolean;
  error: string | null;
}

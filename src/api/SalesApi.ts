import type { Sale } from "../redux/sales/SalesType";

const SALES_STORAGE_KEY = "stockManagement_sales";

// Local storage helper functions
const getSalesFromStorage = (): Sale[] => {
  try {
    const stored = localStorage.getItem(SALES_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveSalesToStorage = (sales: Sale[]): void => {
  try {
    localStorage.setItem(SALES_STORAGE_KEY, JSON.stringify(sales));
  } catch (error) {
    console.error("Failed to save sales to storage:", error);
  }
};

const generateSampleSales = async (): Promise<Sale[]> => {
  try {
    // Fetch users from DummyJSON to use as customers
    const usersResponse = await fetch("https://dummyjson.com/users?limit=10");
    const usersData = await usersResponse.json();

    // Generate mock sales data
    const mockSales: Sale[] = usersData.users.map(
      (user: any, index: number) => ({
        id: Date.now() + index,
        customer_name: `${user.firstName} ${user.lastName}`,
        customer_email: user.email,
        customer_phone: user.phone,
        sale_date: new Date(
          Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000
        )
          .toISOString()
          .split("T")[0],
        total_amount: Math.floor(Math.random() * 5000) + 500,
        total_qty: Math.floor(Math.random() * 50) + 1,
        items: [
          {
            Name: "Sample Product " + (index + 1),
            Category: ["Electronics", "Clothing", "Books", "Home"][
              Math.floor(Math.random() * 4)
            ],
            Qty: Math.floor(Math.random() * 10) + 1,
            Price: Math.floor(Math.random() * 100) + 10,
            Stock_Value: Math.floor(Math.random() * 1000) + 100,
            Amount: 0, // Will be calculated
          },
        ],
        status: ["pending", "completed", "cancelled"][
          Math.floor(Math.random() * 3)
        ] as "pending" | "completed" | "cancelled",
      })
    );

    // Calculate amounts for items
    mockSales.forEach((sale) => {
      sale.items.forEach((item) => {
        item.Amount = item.Qty * item.Price;
      });
    });

    return mockSales;
  } catch (error) {
    throw new Error("Failed to generate sample sales");
  }
};

// Mock API for sales using DummyJSON users as customers
export const fetchSalesApi = async (): Promise<Sale[]> => {
  try {
    let sales = getSalesFromStorage();

    // If no sales in storage, generate some sample data
    if (sales.length === 0) {
      sales = await generateSampleSales();
      saveSalesToStorage(sales);
    }

    // Sort by sale date (newest first)
    sales.sort(
      (a, b) =>
        new Date(b.sale_date).getTime() - new Date(a.sale_date).getTime()
    );

    return sales;
  } catch (error) {
    throw new Error("Failed to fetch sales");
  }
};

export const addSaleApi = async (sale: Omit<Sale, "id">): Promise<Sale> => {
  // Get existing sales from storage
  const sales = getSalesFromStorage();

  // Create new sale with unique ID
  const newSale: Sale = {
    ...sale,
    id: Date.now(),
  };

  // Add to beginning of array (newest first)
  sales.unshift(newSale);
  saveSalesToStorage(sales);

  // Simulate API call with delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(newSale);
    }, 500);
  });
};

export const deleteSaleApi = async (id: number): Promise<void> => {
  // Get existing sales from storage
  const sales = getSalesFromStorage();

  // Filter out the sale to delete
  const filteredSales = sales.filter((sale) => sale.id !== id);
  saveSalesToStorage(filteredSales);

  // Simulate API call with delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 500);
  });
};

export async function updateSaleStatus(
  id: number,
  status: "pending" | "completed" | "cancelled"
): Promise<Sale | null> {
  const sales = getSalesFromStorage();
  const idx = sales.findIndex((s) => s.id === id);
  if (idx !== -1) {
    sales[idx].status = status;
    saveSalesToStorage(sales);
    return sales[idx];
  }
  return null;
}

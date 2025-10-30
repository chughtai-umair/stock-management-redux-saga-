import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  ShoppingCart,
  Package,
  Users,
  TrendingUp,
  DollarSign,
  Activity,
  CheckCircle,
  Clock,
  XCircle,
  UserCheck,
  UserX,
  Building,
  Star,
  AlertTriangle,
} from "lucide-react";
import type { RootState, AppDispatch } from "../../redux/store";
import { fetchSalesRequest } from "../../redux/sales/SalesAction";
import { fetchProductsRequest } from "../../redux/products/ProductAction";
import { fetchPurchasesRequest } from "../../redux/purchase/purchaseAction";
import { fetchStockSummaryRequest } from "../../redux/stock/stockAction";
import { fetchUsersRequest } from "../../redux/user/userAction";
import "./Home.scss";

export function Home() {
  const dispatch = useDispatch<AppDispatch>();

  const { sales, loading: salesLoading } = useSelector(
    (state: RootState) => state.sales
  );
  const { products, loading: productsLoading } = useSelector(
    (state: RootState) => state.products
  );
  const { purchases, loading: purchasesLoading } = useSelector(
    (state: RootState) => state.purchases
  );
  const { stockSummary, loading: stockLoading } = useSelector(
    (state: RootState) => state.stock
  );
  const { users, loading: usersLoading } = useSelector(
    (state: RootState) => state.users
  );

  useEffect(() => {
    if (sales.length === 0) {
      dispatch(fetchSalesRequest());
    }
    if (products.length === 0) {
      dispatch(fetchProductsRequest());
    }
    if (purchases.length === 0) {
      dispatch(fetchPurchasesRequest());
    }
    if (stockSummary.length === 0) {
      dispatch(fetchStockSummaryRequest());
    }
    if (users.length === 0) {
      dispatch(fetchUsersRequest());
    }
  }, [
    dispatch,
    sales.length,
    products.length,
    purchases.length,
    stockSummary.length,
    users.length,
  ]);

  // Calculate dashboard stats
  const getDashboardStats = () => {
    // Sales Stats
    const totalSales = sales.length;
    const totalRevenue = sales.reduce(
      (sum, sale) => sum + sale.total_amount,
      0
    );
    const completedSales = sales.filter(
      (sale) => sale.status === "completed"
    ).length;
    const pendingSales = sales.filter(
      (sale) => sale.status === "pending"
    ).length;
    const cancelledSales = sales.filter(
      (sale) => sale.status === "cancelled"
    ).length;

    // Purchase Stats
    const totalPurchases = purchases.length;
    const totalPurchaseValue = purchases.reduce(
      (sum, purchase) => sum + purchase.totalAmount,
      0
    );
    const completedPurchases = purchases.filter(
      (purchase) => purchase.status === "completed"
    ).length;
    const pendingPurchases = purchases.filter(
      (purchase) => purchase.status === "pending"
    ).length;
    const cancelledPurchases = purchases.filter(
      (purchase) => purchase.status === "cancelled"
    ).length;

    // Product Stats
    const totalProducts = products.length;
    const totalProductValue = products.reduce(
      (sum, product) => sum + product.price * 10,
      0
    ); // Assuming average stock of 10
    const averageProductPrice =
      totalProducts > 0
        ? products.reduce((sum, product) => sum + product.price, 0) /
          totalProducts
        : 0;
    const averageProductRating =
      totalProducts > 0
        ? products.reduce((sum, product) => sum + product.rating.rate, 0) /
          totalProducts
        : 0;

    // User Stats (from live data)
    const totalUsers = users.length;
    const maleUsers = users.filter((user) => user.gender === "male").length;
    const femaleUsers = users.filter((user) => user.gender === "female").length;
    const adminUsers = users.filter((user) => user.role === "admin").length;
    const averageAge =
      totalUsers > 0
        ? Math.round(
            users.reduce((sum, user) => sum + (user.age || 0), 0) / totalUsers
          )
        : 0;

    // Recent sales (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentSales = sales.filter(
      (sale) => new Date(sale.sale_date) >= sevenDaysAgo
    );

    // Stock Stats
    const totalStockItems = stockSummary.length;
    const totalCurrentStock = stockSummary.reduce(
      (sum, item) => sum + item.currentStock,
      0
    );
    const totalStockValue = stockSummary.reduce(
      (sum, item) => sum + item.currentStock * item.averagePrice,
      0
    );
    const lowStockItems = stockSummary.filter(
      (item) => item.currentStock < 10
    ).length;
    const outOfStockItems = stockSummary.filter(
      (item) => item.currentStock === 0
    ).length;

    return {
      totalSales,
      totalRevenue,
      completedSales,
      pendingSales,
      cancelledSales,
      totalPurchases,
      totalPurchaseValue,
      completedPurchases,
      pendingPurchases,
      cancelledPurchases,
      totalProducts,
      totalProductValue,
      averageProductPrice,
      averageProductRating,
      totalUsers,
      maleUsers,
      femaleUsers,
      adminUsers,
      averageAge,
      recentSales: recentSales.length,
      totalCustomers: new Set(sales.map((sale) => sale.customer_email)).size,
      totalStockItems,
      totalCurrentStock,
      totalStockValue,
      lowStockItems,
      outOfStockItems,
    };
  };

  const stats = getDashboardStats();

  if (
    salesLoading ||
    productsLoading ||
    purchasesLoading ||
    stockLoading ||
    usersLoading
  ) {
    return (
      <div className="dashboard-loading">
        <div className="loading-content">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="loading-text">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container" style={{ background: "none" }}>
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <div className="header-text">
            <h1 className="dashboard-title" style={{ fontSize: "1.7rem" }}>
              Stock Management Dashboard
            </h1>
            <p className="dashboard-subtitle" style={{ fontSize: "1rem" }}>
              Monitor your business operations and track key metrics in
              real-time
            </p>
          </div>
          <div className="header-date">
            <div className="date-card">
              <span className="date-label" style={{ fontSize: "0.95rem" }}>
                Today
              </span>
              <span className="date-value" style={{ fontSize: "0.95rem" }}>
                {new Date().toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Sales Management Section */}
      <div className="dashboard-section">
        <div className="section-header">
          <div className="section-title">
            <ShoppingCart className="section-icon" />
            <h2>Sales Management</h2>
          </div>
          <div className="section-subtitle">
            Track sales performance and revenue
          </div>
        </div>
        <div className="cards-grid">
          <div
            className="metric-card sales-primary"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <DollarSign size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>
                ${stats.totalRevenue.toFixed(2)}
              </h3>
              <p style={{ fontSize: "0.95rem" }}>Total Revenue</p>
            </div>
          </div>
          <div
            className="metric-card sales-success"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <ShoppingCart size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.totalSales}</h3>
              <p style={{ fontSize: "0.95rem" }}>Total Sales</p>
            </div>
          </div>
          <div
            className="metric-card sales-info"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <CheckCircle size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.completedSales}</h3>
              <p style={{ fontSize: "0.95rem" }}>Completed Sales</p>
            </div>
          </div>
          <div
            className="metric-card sales-warning"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <Clock size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.pendingSales}</h3>
              <p style={{ fontSize: "0.95rem" }}>Pending Sales</p>
            </div>
          </div>
          <div
            className="metric-card sales-danger"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <XCircle size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.cancelledSales}</h3>
              <p style={{ fontSize: "0.95rem" }}>Cancelled Sales</p>
            </div>
          </div>
          <div
            className="metric-card sales-secondary"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <Activity size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.recentSales}</h3>
              <p style={{ fontSize: "0.95rem" }}>Recent Sales (7 days)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Purchase Management Section */}
      <div className="dashboard-section">
        <div className="section-header">
          <div className="section-title">
            <Building className="section-icon" />
            <h2>Purchase Management</h2>
          </div>
          <div className="section-subtitle">
            Monitor procurement and supplier relations
          </div>
        </div>
        <div className="cards-grid">
          <div
            className="metric-card purchase-primary"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <Package size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.totalPurchases}</h3>
              <p style={{ fontSize: "0.95rem" }}>Total Purchases</p>
            </div>
          </div>
          <div
            className="metric-card purchase-success"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <DollarSign size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>
                ${stats.totalPurchaseValue.toFixed(2)}
              </h3>
              <p style={{ fontSize: "0.95rem" }}>Purchase Value</p>
            </div>
          </div>
          <div
            className="metric-card purchase-info"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <CheckCircle size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.completedPurchases}</h3>
              <p style={{ fontSize: "0.95rem" }}>Completed</p>
            </div>
          </div>
          <div
            className="metric-card purchase-warning"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <Clock size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.pendingPurchases}</h3>
              <p style={{ fontSize: "0.95rem" }}>Pending</p>
            </div>
          </div>
          <div
            className="metric-card purchase-danger"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <XCircle size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.cancelledPurchases}</h3>
              <p style={{ fontSize: "0.95rem" }}>Cancelled</p>
            </div>
          </div>
          <div
            className="metric-card purchase-secondary"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <TrendingUp size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>
                ${stats.averageProductPrice.toFixed(2)}
              </h3>
              <p style={{ fontSize: "0.95rem" }}>Avg Product Price</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stock Management Section */}
      <div className="dashboard-section">
        <div className="section-header">
          <div className="section-title">
            <Package className="section-icon" />
            <h2>Stock Management</h2>
          </div>
          <div className="section-subtitle">
            Track inventory levels and stock movements
          </div>
        </div>
        <div className="cards-grid">
          <div
            className="metric-card stock-primary"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <Package size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.totalStockItems}</h3>
              <p style={{ fontSize: "0.95rem" }}>Stock Items</p>
            </div>
          </div>
          <div
            className="metric-card stock-success"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <TrendingUp size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.totalCurrentStock}</h3>
              <p style={{ fontSize: "0.95rem" }}>Total Quantity</p>
            </div>
          </div>
          <div
            className="metric-card stock-info"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <DollarSign size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>
                ${stats.totalStockValue.toFixed(2)}
              </h3>
              <p style={{ fontSize: "0.95rem" }}>Stock Value</p>
            </div>
          </div>
          <div
            className="metric-card stock-warning"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <AlertTriangle size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.lowStockItems}</h3>
              <p style={{ fontSize: "0.95rem" }}>Low Stock</p>
            </div>
          </div>
          <div
            className="metric-card stock-danger"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <XCircle size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.outOfStockItems}</h3>
              <p style={{ fontSize: "0.95rem" }}>Out of Stock</p>
            </div>
          </div>
          <div
            className="metric-card stock-secondary"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <Star size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>
                {stats.averageProductRating.toFixed(1)}/5
              </h3>
              <p style={{ fontSize: "0.95rem" }}>Product Rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Users Management Section */}
      <div className="dashboard-section">
        <div className="section-header">
          <div className="section-title">
            <Users className="section-icon" />
            <h2>Users Management</h2>
          </div>
          <div className="section-subtitle">
            Monitor user activities and demographics
          </div>
        </div>
        <div className="cards-grid">
          <div
            className="metric-card users-primary"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <Users size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.totalUsers}</h3>
              <p style={{ fontSize: "0.95rem" }}>Total Users</p>
            </div>
          </div>
          <div
            className="metric-card users-success"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <UserCheck size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.adminUsers}</h3>
              <p style={{ fontSize: "0.95rem" }}>Admin Users</p>
            </div>
          </div>
          <div
            className="metric-card users-info"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <UserCheck size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.maleUsers}</h3>
              <p style={{ fontSize: "0.95rem" }}>Male Users</p>
            </div>
          </div>
          <div
            className="metric-card users-warning"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <UserX size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.femaleUsers}</h3>
              <p style={{ fontSize: "0.95rem" }}>Female Users</p>
            </div>
          </div>
          <div
            className="metric-card users-secondary"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <Activity size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.averageAge}</h3>
              <p style={{ fontSize: "0.95rem" }}>Average Age</p>
            </div>
          </div>
          <div
            className="metric-card users-primary"
            style={{
              boxShadow: "0 2px 8px rgba(200,200,200,0.25)",
              fontSize: "0.95rem",
            }}
          >
            <div className="card-icon">
              <Users size={16} />
            </div>
            <div className="card-content">
              <h3 style={{ fontSize: "1.1rem" }}>{stats.totalCustomers}</h3>
              <p style={{ fontSize: "0.95rem" }}>Total Customers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

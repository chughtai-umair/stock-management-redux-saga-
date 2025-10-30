import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Plus,
  Search,
  Download,
  RefreshCw,
  Package,
  TrendingUp,
  TrendingDown,
  Eye,
  Trash2,
  Calendar,
  Hash,
} from "lucide-react";
import type { RootState, AppDispatch } from "../../../redux/store";
import {
  fetchStockTransactionsRequest,
  addStockTransactionRequest,
  deleteStockTransactionRequest,
  fetchStockSummaryRequest,
} from "../../../redux/stock/stockAction";
import { fetchProductsRequest } from "../../../redux/products/ProductAction";
import type { StockTransaction } from "../../../api/stockDBService";
import Swal from "sweetalert2";
import { useToast } from "../../../components/Toast/ToastProvider";
import "./StockManagement.scss";

export function StockManagement() {
  const dispatch = useDispatch<AppDispatch>();
  const { addToast } = useToast();

  const { transactions, stockSummary, loading } = useSelector(
    (state: RootState) => state.stock
  );
  const { products } = useSelector((state: RootState) => state.products);

  const [filteredTransactions, setFilteredTransactions] = useState<
    StockTransaction[]
  >([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentView, setCurrentView] = useState<"transactions" | "summary">(
    "transactions"
  );

  const [formData, setFormData] = useState({
    productId: 0,
    productName: "",
    type: "in" as "in" | "out",
    quantity: 1,
    unitPrice: 0,
    supplierName: "",
    customerName: "",
    notes: "",
    transactionDate: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    // Always fetch latest transactions from IndexedDB on mount
    dispatch(fetchStockTransactionsRequest());
    dispatch(fetchStockSummaryRequest());
    dispatch(fetchProductsRequest());
  }, [dispatch]);

  useEffect(() => {
    applyFilters();
  }, [transactions, searchTerm, typeFilter]);

  const applyFilters = () => {
    let filtered = transactions;

    if (searchTerm) {
      filtered = filtered.filter(
        (transaction) =>
          transaction.productName
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          transaction.supplierName
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          transaction.customerName
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          transaction.notes?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (typeFilter) {
      filtered = filtered.filter(
        (transaction) => transaction.type === typeFilter
      );
    }

    setFilteredTransactions(filtered);
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    if (name === "productId") {
      const selectedProduct = products.find((p) => p.id === parseInt(value));
      setFormData((prev) => ({
        ...prev,
        productId: parseInt(value),
        productName: selectedProduct?.title || "",
        unitPrice: selectedProduct?.price || 0,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]:
          name === "quantity" || name === "unitPrice"
            ? parseFloat(value) || 0
            : value,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.productId || formData.quantity <= 0) {
      addToast({
        type: "error",
        title: "Please fill in all required fields correctly",
      });
      return;
    }

    const totalAmount = formData.quantity * formData.unitPrice;

    const transactionData = {
      productId: formData.productId,
      productName: formData.productName,
      type: formData.type,
      quantity: formData.quantity,
      unitPrice: formData.unitPrice,
      totalAmount,
      supplierName: formData.type === "in" ? formData.supplierName : undefined,
      customerName: formData.type === "out" ? formData.customerName : undefined,
      notes: formData.notes,
      transactionDate: formData.transactionDate,
    };

    // Add to IndexedDB via Redux Saga
    dispatch(addStockTransactionRequest(transactionData));

    setShowAddModal(false);
    setFormData({
      productId: 0,
      productName: "",
      type: "in",
      quantity: 1,
      unitPrice: 0,
      supplierName: "",
      customerName: "",
      notes: "",
      transactionDate: new Date().toISOString().split("T")[0],
    });

    addToast({
      type: "success",
      title: `Stock ${formData.type} transaction added successfully!`,
    });
    // List will auto-refresh from saga after add
  };

  const handleDelete = async (
    id: number,
    productName: string,
    type: string
  ) => {
    const result = await Swal.fire({
      title: "Delete Transaction?",
      text: `Are you sure you want to delete this stock ${type} transaction for ${productName}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, delete!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      dispatch(deleteStockTransactionRequest(id));
      Swal.fire({
        title: "Deleted!",
        text: "Stock transaction has been deleted successfully.",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const handleRefresh = () => {
    dispatch(fetchStockTransactionsRequest());
    dispatch(fetchStockSummaryRequest());
    setSearchTerm("");
    setTypeFilter("");
    addToast({
      type: "success",
      title: "Stock data refreshed successfully!",
    });
  };

  const getTransactionBadge = (type: string) => {
    return type === "in" ? (
      <span className="badge badge-in">
        <TrendingUp size={12} />
        Stock In
      </span>
    ) : (
      <span className="badge badge-out">
        <TrendingDown size={12} />
        Stock Out
      </span>
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="stock-management-container">
      {/* Header */}
      <div className="stock-header">
        <div className="header-content">
          <div className="header-info">
            <h2 className="page-title">Stock Management</h2>
            <p className="page-subtitle">
              Track stock in/out transactions and inventory levels
            </p>
          </div>
          <div className="header-actions">
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="btn-add"
            >
              <Plus size={16} />
              Add Transaction
            </button>
            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading}
              className="refresh-btn"
            >
              <RefreshCw size={16} />
              {loading ? "Loading..." : "Refresh"}
            </button>
          </div>
        </div>

        {/* View Toggle */}
        <div className="view-toggle">
          <button
            type="button"
            className={`toggle-btn ${
              currentView === "transactions" ? "active" : ""
            }`}
            onClick={() => setCurrentView("transactions")}
          >
            Transactions ({transactions.length})
          </button>
          <button
            type="button"
            className={`toggle-btn ${
              currentView === "summary" ? "active" : ""
            }`}
            onClick={() => setCurrentView("summary")}
          >
            Stock Summary ({stockSummary.length})
          </button>
        </div>

        {/* Filters */}
        {currentView === "transactions" && (
          <div className="filters-container">
            <div className="search-container">
              <input
                type="text"
                placeholder="Search by product, supplier, customer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <Search size={18} className="search-icon" />
            </div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="type-filter"
            >
              <option value="">All Types</option>
              <option value="in">Stock In</option>
              <option value="out">Stock Out</option>
            </select>
            <button type="button" className="export-btn">
              <Download size={16} />
              Export
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      {currentView === "transactions" ? (
        // Transactions View
        <div className="transactions-table-container">
          <div className="table-wrapper">
            <table className="transactions-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Product</th>
                  <th>Type</th>
                  <th>Quantity</th>
                  <th>Unit Price</th>
                  <th>Total Amount</th>
                  <th>Source/Destination</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="no-data">
                      {searchTerm || typeFilter
                        ? "No transactions found matching your criteria."
                        : "No stock transactions available."}
                    </td>
                  </tr>
                ) : (
                  filteredTransactions.map((transaction) => (
                    <tr key={transaction.id} className="transaction-row">
                      <td>
                        <div className="transaction-date">
                          <Calendar size={14} />
                          {formatDate(transaction.transactionDate)}
                        </div>
                      </td>
                      <td>
                        <div className="product-info">
                          <div className="product-name">
                            {transaction.productName}
                          </div>
                          <small className="product-id">
                            ID: {transaction.productId}
                          </small>
                        </div>
                      </td>
                      <td>{getTransactionBadge(transaction.type)}</td>
                      <td>
                        <div className="quantity">
                          <Hash size={14} />
                          {transaction.quantity}
                        </div>
                      </td>
                      <td>{formatCurrency(transaction.unitPrice)}</td>
                      <td>
                        <div className="total-amount">
                          {formatCurrency(transaction.totalAmount)}
                        </div>
                      </td>
                      <td>
                        <div className="source-destination">
                          {transaction.type === "in" ? (
                            <div>
                              <strong>Supplier:</strong>
                              <br />
                              {transaction.supplierName || "N/A"}
                            </div>
                          ) : (
                            <div>
                              <strong>Customer:</strong>
                              <br />
                              {transaction.customerName || "N/A"}
                            </div>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            type="button"
                            className="btn-view"
                            title="View Details"
                          >
                            <Eye size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleDelete(
                                transaction.id,
                                transaction.productName,
                                transaction.type
                              )
                            }
                            className="btn-delete"
                            title="Delete Transaction"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        // Stock Summary View
        <div className="summary-grid">
          {stockSummary.length === 0 ? (
            <div className="no-data">No stock summary available.</div>
          ) : (
            stockSummary.map((item) => (
              <div key={item.productId} className="summary-card">
                <div className="card-header">
                  <h4 className="product-name">{item.productName}</h4>
                  <div className="product-id">ID: {item.productId}</div>
                </div>
                <div className="card-body">
                  <div className="stock-info">
                    <div className="stock-item">
                      <TrendingUp className="icon in" />
                      <div>
                        <div className="label">Total In</div>
                        <div className="value">{item.totalIn}</div>
                      </div>
                    </div>
                    <div className="stock-item">
                      <TrendingDown className="icon out" />
                      <div>
                        <div className="label">Total Out</div>
                        <div className="value">{item.totalOut}</div>
                      </div>
                    </div>
                    <div className="stock-item">
                      <Package className="icon current" />
                      <div>
                        <div className="label">Current Stock</div>
                        <div
                          className={`value ${
                            item.currentStock < 10 ? "low-stock" : ""
                          }`}
                        >
                          {item.currentStock}
                        </div>
                      </div>
                    </div>
                    <div className="stock-item">
                      <span className="icon">$</span>
                      <div>
                        <div className="label">Avg Price</div>
                        <div className="value">
                          {formatCurrency(item.averagePrice)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Add Transaction Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add Stock Transaction</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="close-btn"
              >
                ×
              </button>
            </div>
            {products.length === 0 ? (
              <div
                className="no-products-warning"
                style={{ color: "red", textAlign: "center", margin: "20px 0" }}
              >
                No products available. Please add products first.
                <br />
                You cannot add a stock transaction until products are available.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="modal-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="type">Transaction Type *</label>
                    <select
                      id="type"
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      className="form-select"
                      required
                    >
                      <option value="in">Stock In</option>
                      <option value="out">Stock Out</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="productId">Select Product *</label>
                    <select
                      id="productId"
                      name="productId"
                      value={formData.productId}
                      onChange={handleInputChange}
                      className="form-select"
                      required
                    >
                      <option value="">Choose a product...</option>
                      {products.map((product) => (
                        <option key={product.id} value={product.id}>
                          {product.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="quantity">Quantity *</label>
                    <input
                      type="number"
                      id="quantity"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleInputChange}
                      min="1"
                      step="1"
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="unitPrice">Unit Price *</label>
                    <input
                      type="number"
                      id="unitPrice"
                      name="unitPrice"
                      value={formData.unitPrice}
                      onChange={handleInputChange}
                      min="0"
                      step="0.01"
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="transactionDate">Transaction Date *</label>
                    <input
                      type="date"
                      id="transactionDate"
                      name="transactionDate"
                      value={formData.transactionDate}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>

                  {formData.type === "in" ? (
                    <div className="form-group">
                      <label htmlFor="supplierName">Supplier Name</label>
                      <input
                        type="text"
                        id="supplierName"
                        name="supplierName"
                        value={formData.supplierName}
                        onChange={handleInputChange}
                        className="form-input"
                        placeholder="Enter supplier name"
                      />
                    </div>
                  ) : (
                    <div className="form-group">
                      <label htmlFor="customerName">Customer Name</label>
                      <input
                        type="text"
                        id="customerName"
                        name="customerName"
                        value={formData.customerName}
                        onChange={handleInputChange}
                        className="form-input"
                        placeholder="Enter customer name"
                      />
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="notes">Notes</label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={3}
                    className="form-textarea"
                    placeholder="Add any additional notes..."
                  />
                </div>

                <div className="total-display">
                  <strong>
                    Total Amount:{" "}
                    {formatCurrency(formData.quantity * formData.unitPrice)}
                  </strong>
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="btn-cancel"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-submit"
                    disabled={!formData.productId || formData.quantity <= 0}
                  >
                    Add Transaction
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

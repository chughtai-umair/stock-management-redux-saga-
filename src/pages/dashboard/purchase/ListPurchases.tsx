import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Search,
  Trash2,
  Download,
  RefreshCw,
  Eye,
  Calendar,
  Plus,
} from "lucide-react";
import type { RootState, AppDispatch } from "../../../redux/store";
import {
  fetchPurchasesRequest,
  deletePurchaseRequest,
} from "../../../redux/purchase/purchaseAction";
import type { Purchase } from "../../../types/purchase";
import Swal from "sweetalert2";
import { useToast } from "../../../components/Toast/ToastProvider";
import "./ListPurchases.scss";

export function ListPurchases() {
  const dispatch = useDispatch<AppDispatch>();
  const { purchases, loading, error } = useSelector(
    (state: RootState) => state.purchases
  );
  const { addToast } = useToast();

  const [filteredPurchases, setFilteredPurchases] = useState<Purchase[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    dispatch(fetchPurchasesRequest());
  }, [dispatch]);

  useEffect(() => {
    applyFilters();
  }, [purchases, searchTerm, statusFilter]);

  const applyFilters = () => {
    let filtered = purchases;

    if (searchTerm) {
      filtered = filtered.filter(
        (purchase) =>
          purchase.productName
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          purchase.supplierName
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          purchase.notes?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter) {
      filtered = filtered.filter(
        (purchase) => purchase.status === statusFilter
      );
    }

    setFilteredPurchases(filtered);
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const handleStatusFilter = (status: string) => {
    setStatusFilter(status);
  };

  const handleRefresh = (e?: React.MouseEvent<HTMLButtonElement>) => {
    e?.preventDefault();
    dispatch(fetchPurchasesRequest());
    setSearchTerm("");
    setStatusFilter("");
    addToast({
      type: "success",
      title: "Purchases refreshed successfully!",
    });
  };

  const handleDelete = async (id: number, productName: string) => {
    const result = await Swal.fire({
      title: "Delete Purchase?",
      text: `Are you sure you want to delete purchase for ${productName}? This action cannot be undone.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, delete!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      dispatch(deletePurchaseRequest(id));
      Swal.fire({
        title: "Deleted!",
        text: "Purchase has been deleted successfully.",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { color: "#856404", bg: "#fff3cd", border: "#ffeaa7" },
      completed: { color: "#155724", bg: "#d4edda", border: "#c3e6cb" },
      cancelled: { color: "#721c24", bg: "#f8d7da", border: "#f5c6cb" },
    };

    const config =
      statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;

    return (
      <span
        style={{
          padding: "4px 8px",
          borderRadius: "12px",
          border: `1px solid ${config.border}`,
          fontSize: "12px",
          fontWeight: "500",
          textTransform: "capitalize",
          backgroundColor: config.bg,
          color: config.color,
        }}
      >
        {status}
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

  if (error) {
    return (
      <div className="purchase-list-container">
        <div className="alert alert-danger">
          <strong>Error:</strong> {error}
          <button
            type="button"
            onClick={handleRefresh}
            className="btn btn-outline-danger btn-sm ms-3"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="purchase-list-container">
        <div className="loading-container">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading purchases...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="purchase-list-container">
      <div className="purchase-list-header">
        <div className="header-content">
          <div className="header-info">
            <h2 className="page-title">Purchase Management</h2>
            <p className="page-subtitle">
              Manage and track all purchase orders ({purchases.length} total)
            </p>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading}
              className="refresh-btn"
            >
              <RefreshCw size={16} />
              {loading ? "Loading..." : "Refresh"}
            </button>
            <button
              type="button"
              className="btn btn-success"
              onClick={() => setShowAddModal(true)}
            >
              <Plus size={16} /> Add Purchase
            </button>
          </div>
        </div>

        <div className="filters-container">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search by product, supplier, or notes..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="search-input"
            />
            <Search size={18} className="search-icon" />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => handleStatusFilter(e.target.value)}
            className="status-filter"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <button type="button" className="export-btn">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      <div className="purchases-table-container">
        <div className="table-wrapper">
          <table className="purchases-table">
            <thead>
              <tr>
                <th>Purchase ID</th>
                <th>Product Details</th>
                <th>Supplier</th>
                <th>Quantity & Price</th>
                <th>Total Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPurchases.length === 0 ? (
                <tr>
                  <td colSpan={8} className="no-data">
                    {searchTerm || statusFilter
                      ? "No purchases found matching your criteria."
                      : "No purchases available."}
                  </td>
                </tr>
              ) : (
                filteredPurchases.map((purchase) => (
                  <tr key={purchase.id} className="purchase-row">
                    <td>
                      <div className="purchase-id">
                        <strong>#{purchase.id}</strong>
                        <small>{purchase.notes}</small>
                      </div>
                    </td>
                    <td>
                      <div className="product-info">
                        <div className="product-name">
                          {purchase.productName}
                        </div>
                        <small className="product-id">
                          Product ID: {purchase.productId}
                        </small>
                      </div>
                    </td>
                    <td>
                      <div className="supplier-info">
                        <div className="supplier-name">
                          {purchase.supplierName}
                        </div>
                        <small className="supplier-id">
                          Supplier ID: {purchase.supplierId}
                        </small>
                      </div>
                    </td>
                    <td>
                      <div className="quantity-price">
                        <div className="quantity">Qty: {purchase.quantity}</div>
                        <div className="unit-price">
                          {formatCurrency(purchase.unitPrice)} each
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="total-amount">
                        {formatCurrency(purchase.totalAmount)}
                      </div>
                    </td>
                    <td>
                      <div className="purchase-date">
                        <Calendar size={14} />
                        {formatDate(purchase.purchaseDate)}
                      </div>
                    </td>
                    <td>{getStatusBadge(purchase.status)}</td>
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
                            handleDelete(purchase.id, purchase.productName)
                          }
                          className="btn-delete"
                          title="Delete Purchase"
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

      {filteredPurchases.length > 0 && (
        <div className="table-footer">
          <div className="results-info">
            Showing {filteredPurchases.length} of {purchases.length} purchases
            {(searchTerm || statusFilter) && (
              <span className="filter-info">
                {" "}
                (filtered by{" "}
                {[
                  searchTerm && `search: "${searchTerm}"`,
                  statusFilter && `status: ${statusFilter}`,
                ]
                  .filter(Boolean)
                  .join(", ")}
                )
              </span>
            )}
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <iframe
              src="/purchase/add"
              title="Add Purchase"
              style={{ width: "100%", height: "600px", border: "none" }}
            />
            <button
              type="button"
              className="close-btn"
              onClick={() => setShowAddModal(false)}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

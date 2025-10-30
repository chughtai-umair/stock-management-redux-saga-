import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Search, Plus, Eye, Trash2, Filter } from "lucide-react";
import type { RootState, AppDispatch } from "../../../redux/store";
import {
  fetchSalesRequest,
  deleteSaleRequest,
} from "../../../redux/sales/SalesAction";
import { useToast } from "../../../components/Toast/ToastProvider";
import "./ListSales.scss";

export function ListSales() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { sales, loading, error } = useSelector(
    (state: RootState) => state.sales
  );
  const { addToast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    dispatch(fetchSalesRequest());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      addToast({
        type: "error",
        title: "Error",
        message: error,
      });
    }
  }, [error, addToast]);

  const filteredSales = sales
    .filter((sale) => {
      const matchesSearch =
        sale.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sale.customer_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sale.id.toString().includes(searchTerm);

      const matchesStatus =
        statusFilter === "all" || sale.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      let aValue: any, bValue: any;

      switch (sortBy) {
        case "date":
          aValue = new Date(a.sale_date);
          bValue = new Date(b.sale_date);
          break;
        case "amount":
          aValue = a.total_amount;
          bValue = b.total_amount;
          break;
        case "customer":
          aValue = a.customer_name.toLowerCase();
          bValue = b.customer_name.toLowerCase();
          break;
        default:
          aValue = a.id;
          bValue = b.id;
      }

      if (sortOrder === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this sale?")) {
      dispatch(deleteSaleRequest(id));
      addToast({
        type: "success",
        title: "Success",
        message: "Sale deleted successfully",
      });
    }
  };
  const getStatusBadge = (status: string) => {
    return (
      <span className={`status-badge ${status}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }
  return (
    <div className="sales-container">
      {/* Header */}
      <div className="sales-header">
        <h2>Sales Management</h2>
        <button className="add-sale-btn" onClick={() => navigate("/sales/add")}>
          <Plus size={16} />
          Add New Sale
        </button>
      </div>{" "}
      {/* Filters and Search */}
      <div className="filters-card">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-4">
              <div className="search-container">
                <Search className="search-icon" size={16} />
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search by customer name, email, or sale ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-2">
              <select
                className="filter-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div className="col-md-2">
              <select
                className="filter-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="date">Sort by Date</option>
                <option value="amount">Sort by Amount</option>
                <option value="customer">Sort by Customer</option>
              </select>
            </div>
            <div className="col-md-2">
              <select
                className="filter-select"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
              >
                <option value="desc">Descending</option>
                <option value="asc">Ascending</option>
              </select>
            </div>
            <div className="col-md-2">
              <button
                className="clear-btn"
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("all");
                  setSortBy("date");
                  setSortOrder("desc");
                }}
              >
                <Filter size={16} />
                Clear
              </button>
            </div>
          </div>
        </div>
      </div>{" "}
      {/* Sales Table */}
      <div className="sales-table-container">
        {filteredSales.length === 0 ? (
          <div className="empty-state">
            <h5>No sales found</h5>
            <p>
              {searchTerm || statusFilter !== "all"
                ? "Try adjusting your search criteria"
                : "Start by adding your first sale"}
            </p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="sales-table">
              <thead>
                <tr>
                  <th>Sale ID</th>
                  <th>Customer</th>
                  <th>Contact</th>
                  <th className="text-center">Sale Date</th>
                  <th className="text-center">Items & Qty</th>
                  <th className="text-right">Total Amount</th>
                  <th className="text-center">Status</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>{" "}
              <tbody>
                {filteredSales.map((sale) => (
                  <tr key={sale.id}>
                    <td>
                      <span className="sale-id">#{sale.id}</span>
                    </td>
                    <td>
                      <div className="customer-info">
                        <div className="customer-name">
                          {sale.customer_name}
                        </div>
                        <div className="customer-email">
                          {sale.customer_email}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="contact-info">{sale.customer_phone}</div>
                    </td>
                    <td className="text-center">
                      <div className="sale-date">
                        {new Date(sale.sale_date).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="text-center">
                      <div className="items-info">
                        <div>
                          <span className="items-badge">
                            {sale.items.length} items
                          </span>
                        </div>
                        <div className="quantity-info">
                          Qty: {sale.total_qty}
                        </div>
                      </div>
                    </td>
                    <td className="text-right">
                      <div className="total-amount">
                        ${sale.total_amount.toFixed(2)}
                      </div>
                    </td>
                    <td className="text-center">
                      {getStatusBadge(sale.status)}
                    </td>
                    <td className="text-center">
                      <div className="actions">
                        <button
                          onClick={() => navigate(`/sales/view/${sale.id}`)}
                          title="View Details"
                          className="action-btn view-btn"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(sale.id)}
                          title="Delete Sale"
                          className="action-btn delete-btn"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}{" "}
              </tbody>
            </table>
          </div>
        )}

        {/* Table Footer */}
        {filteredSales.length > 0 && (
          <div className="table-footer">
            <div>
              Showing {filteredSales.length} of {sales.length} sales
            </div>
            <div className="filter-info">
              {searchTerm && (
                <span>
                  Search: "<strong>{searchTerm}</strong>"
                </span>
              )}
              {statusFilter !== "all" && (
                <span>
                  Status: <strong>{statusFilter}</strong>
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

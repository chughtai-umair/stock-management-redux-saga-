import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { ArrowLeft, User, Mail, Phone, Calendar, Package } from "lucide-react";
import type { RootState, AppDispatch } from "../../../redux/store";
import { updateSaleStatusRequest } from "../../../redux/sales/SalesAction";

export function SalesDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { sales } = useSelector((state: RootState) => state.sales);

  const sale = sales.find((s) => s.id === parseInt(id || "0"));

  if (!sale) {
    return (
      <div className="container-fluid p-4">
        <div className="text-center py-5">
          <h3 className="text-muted">Sale not found</h3>
          <button
            className="btn btn-primary mt-3"
            onClick={() => navigate("/sales/list")}
          >
            Back to Sales List
          </button>
        </div>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    const statusClasses = {
      pending: "bg-warning text-dark",
      completed: "bg-success text-white",
      cancelled: "bg-danger text-white",
    };

    return (
      <span
        className={`badge ${
          statusClasses[status as keyof typeof statusClasses]
        } fs-6`}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div className="container-fluid p-4">
      {/* Header */}
      <div className="d-flex align-items-center mb-4">
        <button
          className="btn btn-outline-secondary me-3"
          onClick={() => navigate("/sales/list")}
        >
          <ArrowLeft size={16} className="me-1" />
          Back
        </button>
        <h2 className="text-primary mb-0">Sale Details - #{sale.id}</h2>
        <div className="ms-auto">{getStatusBadge(sale.status)}</div>
      </div>

      <div className="row">
        {/* Customer Information Card */}
        <div className="col-md-6 mb-4">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">
                <User size={20} className="me-2" />
                Customer Information
              </h5>
            </div>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-12">
                  <label className="form-label text-muted">Customer Name</label>
                  <p className="fw-bold">{sale.customer_name}</p>
                </div>
                <div className="col-12">
                  <label className="form-label text-muted">
                    <Mail size={16} className="me-1" />
                    Email
                  </label>
                  <p>{sale.customer_email}</p>
                </div>
                <div className="col-12">
                  <label className="form-label text-muted">
                    <Phone size={16} className="me-1" />
                    Phone
                  </label>
                  <p>{sale.customer_phone}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sale Information Card */}
        <div className="col-md-6 mb-4">
          <div className="card shadow">
            <div className="card-header bg-success text-white">
              <h5 className="mb-0">
                <Package size={20} className="me-2" />
                Sale Information
              </h5>
            </div>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-12">
                  <label className="form-label text-muted">
                    <Calendar size={16} className="me-1" />
                    Sale Date
                  </label>
                  <p className="fw-bold">
                    {new Date(sale.sale_date).toLocaleDateString()}
                  </p>
                </div>
                <div className="col-6">
                  <label className="form-label text-muted">Total Items</label>
                  <p className="fw-bold text-info">{sale.items.length}</p>
                </div>
                <div className="col-6">
                  <label className="form-label text-muted">
                    Total Quantity
                  </label>
                  <p className="fw-bold text-primary">{sale.total_qty}</p>
                </div>
                <div className="col-12">
                  <label className="form-label text-muted">Total Amount</label>
                  <h4 className="text-success mb-0">
                    ${sale.total_amount.toFixed(2)}
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sale Items Table */}
      <div className="card shadow">
        <div className="card-header bg-info text-white">
          <h5 className="mb-0">Sale Items</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  <th>Sr#</th>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Unit Price</th>
                  <th>Stock Value</th>
                  <th>Total Amount</th>
                </tr>
              </thead>
              <tbody>
                {sale.items.map((item, index) => (
                  <tr key={index}>
                    <td className="text-center">{index + 1}</td>
                    <td className="fw-bold">{item.Name}</td>
                    <td>
                      <span className="badge bg-secondary">
                        {item.Category}
                      </span>
                    </td>
                    <td className="text-center">{item.Qty}</td>
                    <td className="text-end">${item.Price.toFixed(2)}</td>
                    <td className="text-end">${item.Stock_Value.toFixed(2)}</td>
                    <td className="text-end fw-bold text-success">
                      ${item.Amount.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="table-success">
                <tr>
                  <td colSpan={3} className="text-end fw-bold">
                    Totals:
                  </td>
                  <td className="text-center fw-bold text-primary">
                    {sale.total_qty}
                  </td>
                  <td></td>
                  <td></td>
                  <td className="text-end fw-bold text-success">
                    ${sale.total_amount.toFixed(2)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="d-flex justify-content-end gap-2 mt-4">
        <button
          className="btn btn-secondary"
          onClick={() => navigate("/sales/list")}
        >
          Back to List
        </button>
        <button className="btn btn-primary" onClick={() => window.print()}>
          Print Invoice
        </button>
        {sale.status === "pending" && (
          <button
            className="btn btn-success"
            onClick={() =>
              dispatch(updateSaleStatusRequest(sale.id, "completed"))
            }
          >
            Mark as Completed
          </button>
        )}
      </div>
    </div>
  );
}

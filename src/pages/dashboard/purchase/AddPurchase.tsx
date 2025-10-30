import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Save, ArrowLeft, Package, User, DollarSign, Hash } from "lucide-react";
import type { RootState, AppDispatch } from "../../../redux/store";
import {
  addPurchaseRequest,
  fetchSuppliersRequest,
} from "../../../redux/purchase/purchaseAction";
import { fetchProductsRequest } from "../../../redux/products/ProductAction";
import { addStockTransactionRequest } from "../../../redux/stock/stockAction";
import type { CreatePurchaseData } from "../../../types/purchase";
import Swal from "sweetalert2";
import { useToast } from "../../../components/Toast/ToastProvider";
import "./AddPurchase.scss";

export function AddPurchase() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const { loading, suppliers } = useSelector(
    (state: RootState) => state.purchases
  );
  const { products } = useSelector((state: RootState) => state.products);

  const [formData, setFormData] = useState<CreatePurchaseData>({
    productId: 0,
    productName: "",
    supplierId: 0,
    supplierName: "",
    quantity: 1,
    unitPrice: 0,
    notes: "",
  });

  const [errors, setErrors] = useState<Partial<CreatePurchaseData>>({});
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    dispatch(fetchSuppliersRequest());
    dispatch(fetchProductsRequest());
  }, [dispatch]);

  useEffect(() => {
    setTotalAmount(formData.quantity * formData.unitPrice);
  }, [formData.quantity, formData.unitPrice]);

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
    } else if (name === "supplierId") {
      const selectedSupplier = suppliers.find((s) => s.id === parseInt(value));
      setFormData((prev) => ({
        ...prev,
        supplierId: parseInt(value),
        supplierName: selectedSupplier?.name || "",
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

    // Clear error for this field
    if (errors[name as keyof CreatePurchaseData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<CreatePurchaseData> = {};

    if (!formData.productId) {
      newErrors.productId = 0;
    }
    if (!formData.supplierId) {
      newErrors.supplierId = 0;
    }
    if (formData.quantity <= 0) {
      newErrors.quantity = 0;
    }
    if (formData.unitPrice <= 0) {
      newErrors.unitPrice = 0;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      addToast({
        type: "error",
        title: "Please fill in all required fields correctly",
      });
      return;
    }

    // Show confirmation dialog
    const result = await Swal.fire({
      title: "Create Purchase Order?",
      html: `
        <div style="text-align: left; margin: 10px 0;">
          <p><strong>Product:</strong> ${formData.productName}</p>
          <p><strong>Supplier:</strong> ${formData.supplierName}</p>
          <p><strong>Quantity:</strong> ${formData.quantity}</p>
          <p><strong>Unit Price:</strong> $${formData.unitPrice.toFixed(2)}</p>
          <p><strong>Total Amount:</strong> $${totalAmount.toFixed(2)}</p>
        </div>
      `,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#28a745",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, create it!",
      cancelButtonText: "Cancel",
    });
    if (result.isConfirmed) {
      // Create purchase order
      dispatch(addPurchaseRequest(formData));

      // Also add stock in transaction
      const stockTransaction = {
        productId: formData.productId,
        productName: formData.productName,
        type: "in" as const,
        quantity: formData.quantity,
        unitPrice: formData.unitPrice,
        totalAmount: totalAmount,
        supplierName: formData.supplierName,
        notes: formData.notes,
        transactionDate: new Date().toISOString(),
      };

      dispatch(addStockTransactionRequest(stockTransaction));

      Swal.fire({
        title: "Success!",
        text: "Purchase order and stock entry have been created successfully.",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });

      // Reset form
      setFormData({
        productId: 0,
        productName: "",
        supplierId: 0,
        supplierName: "",
        quantity: 1,
        unitPrice: 0,
        notes: "",
      });
      setErrors({});

      addToast({
        type: "success",
        title: "Purchase order created successfully!",
      });
    }
  };

  const handleGoBack = () => {
    navigate("/purchase/list");
  };

  return (
    <div className="add-purchase-container">
      <div className="page-header">
        <button type="button" onClick={handleGoBack} className="back-btn">
          <ArrowLeft size={16} />
          Back to Purchases
        </button>
        <div className="header-info">
          <h2 className="page-title">Create Purchase Order</h2>
          <p className="page-subtitle">
            Create a new purchase order for inventory restocking
          </p>
        </div>
      </div>

      <div className="purchase-form-container">
        <form onSubmit={handleSubmit} className="purchase-form">
          <div className="form-grid">
            {/* Product Selection */}
            <div className="form-group">
              <label htmlFor="productId" className="form-label">
                <Package size={16} />
                Select Product *
              </label>
              <select
                id="productId"
                name="productId"
                value={formData.productId}
                onChange={handleInputChange}
                className={`form-select ${errors.productId ? "error" : ""}`}
                required
              >
                <option value="">Choose a product...</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.title} - ${product.price}
                  </option>
                ))}
              </select>
              {errors.productId && (
                <span className="error-message">Please select a product</span>
              )}
            </div>

            {/* Supplier Selection */}
            <div className="form-group">
              <label htmlFor="supplierId" className="form-label">
                <User size={16} />
                Select Supplier *
              </label>
              <select
                id="supplierId"
                name="supplierId"
                value={formData.supplierId}
                onChange={handleInputChange}
                className={`form-select ${errors.supplierId ? "error" : ""}`}
                required
              >
                <option value="">Choose a supplier...</option>
                {suppliers.map((supplier) => (
                  <option key={supplier.id} value={supplier.id}>
                    {supplier.name} - {supplier.company}
                  </option>
                ))}
              </select>
              {errors.supplierId && (
                <span className="error-message">Please select a supplier</span>
              )}
            </div>

            {/* Quantity */}
            <div className="form-group">
              <label htmlFor="quantity" className="form-label">
                <Hash size={16} />
                Quantity *
              </label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                min="1"
                step="1"
                className={`form-input ${errors.quantity ? "error" : ""}`}
                placeholder="Enter quantity"
                required
              />
              {errors.quantity && (
                <span className="error-message">
                  Quantity must be greater than 0
                </span>
              )}
            </div>

            {/* Unit Price */}
            <div className="form-group">
              <label htmlFor="unitPrice" className="form-label">
                <DollarSign size={16} />
                Unit Price *
              </label>
              <input
                type="number"
                id="unitPrice"
                name="unitPrice"
                value={formData.unitPrice}
                onChange={handleInputChange}
                min="0"
                step="0.01"
                className={`form-input ${errors.unitPrice ? "error" : ""}`}
                placeholder="Enter unit price"
                required
              />
              {errors.unitPrice && (
                <span className="error-message">
                  Unit price must be greater than 0
                </span>
              )}
            </div>
          </div>

          {/* Notes */}
          <div className="form-group full-width">
            <label htmlFor="notes" className="form-label">
              Notes (Optional)
            </label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              rows={3}
              className="form-textarea"
              placeholder="Add any additional notes or special instructions..."
            />
          </div>

          {/* Total Amount Display */}
          <div className="total-section">
            <div className="total-card">
              <h3 className="total-label">Total Purchase Amount</h3>
              <div className="total-amount">${totalAmount.toFixed(2)}</div>
              <div className="total-breakdown">
                {formData.quantity} × ${formData.unitPrice.toFixed(2)} = $
                {totalAmount.toFixed(2)}
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button
              type="button"
              onClick={handleGoBack}
              className="btn-cancel"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-submit"
              disabled={loading || !formData.productId || !formData.supplierId}
            >
              {loading ? (
                <>
                  <div className="spinner-border spinner-border-sm me-2" />
                  Creating...
                </>
              ) : (
                <>
                  <Save size={16} />
                  Create Purchase Order
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

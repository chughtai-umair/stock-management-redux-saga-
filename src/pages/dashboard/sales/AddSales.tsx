import { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Plus, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import type { RootState, AppDispatch } from "../../../redux/store";
import { addSaleRequest } from "../../../redux/sales/SalesAction";
import { addStockTransactionRequest } from "../../../redux/stock/stockAction";
import { useToast } from "../../../components/Toast/ToastProvider";

interface SalesRow {
  Name: string;
  Category: string;
  Qty: number;
  Price: number;
  Stock_Value: number;
}

interface SalesFormValues {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  rows: SalesRow[];
}

const schema = yup.object().shape({
  customer_name: yup.string().required("Customer name is required"),
  customer_email: yup
    .string()
    .email("Invalid email")
    .required("Customer email is required"),
  customer_phone: yup.string().required("Customer phone is required"),
  rows: yup
    .array()
    .of(
      yup.object().shape({
        Name: yup.string().required("Name is required"),
        Category: yup.string().required("Category is required"),
        Qty: yup
          .number()
          .required("Qty is required")
          .min(1, "Qty must be positive")
          .test(
            "stock-check",
            "Quantity exceeds available stock",
            function (value) {
              const stockValue = this.parent.Stock_Value;
              return !value || !stockValue || value <= stockValue;
            }
          ),
        Price: yup
          .number()
          .required("Price is required")
          .min(1, "Price must be positive"),
        Stock_Value: yup
          .number()
          .required("Stock value is required")
          .min(1, "Stock must be positive"),
      })
    )
    .min(1, "At least one product row is required"),
});

export function AddSales() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { addLoading, addError } = useSelector(
    (state: RootState) => state.sales
  );
  const { addToast } = useToast();

  const {
    control,
    handleSubmit,
    reset,
    register,
    watch,
    formState: { errors },
  } = useForm<SalesFormValues>({
    resolver: yupResolver(schema as any),
    defaultValues: {
      customer_name: "",
      customer_email: "",
      customer_phone: "",
      rows: [{ Name: "", Category: "", Qty: 0, Price: 0, Stock_Value: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "rows",
  });

  const formValues = watch("rows");

  // Calculate totals
  const calculateTotals = () => {
    const totalQty = formValues.reduce((sum, row) => sum + (row.Qty || 0), 0);
    const totalAmount = formValues.reduce(
      (sum, row) => sum + (row.Qty || 0) * (row.Price || 0),
      0
    );
    return { totalQty, totalAmount };
  };
  const { totalQty, totalAmount } = calculateTotals();

  // Check stock availability for each row
  const checkStockAvailability = (qty: number, stock: number) => {
    if (!qty || !stock) return { isValid: true, message: "" };
    if (qty > stock) {
      return {
        isValid: false,
        message: `Quantity (${qty}) exceeds available stock (${stock})`,
      };
    }
    return { isValid: true, message: "" };
  };

  // Add new row function
  const addRow = () => {
    append({ Name: "", Category: "", Qty: 0, Price: 0, Stock_Value: 0 });
  }; // Submit handler
  const onSubmit = async (data: SalesFormValues) => {
    // Additional stock validation before submission
    const stockErrors = data.rows
      .map((row, index) => {
        const stockCheck = checkStockAvailability(row.Qty, row.Stock_Value);
        if (!stockCheck.isValid) {
          return `Row ${index + 1}: ${stockCheck.message}`;
        }
        return null;
      })
      .filter(Boolean);

    if (stockErrors.length > 0) {
      // Show SweetAlert for stock validation errors
      await Swal.fire({
        icon: "error",
        title: "Stock Validation Error!",
        html: `<div style="text-align: left;">
          <p><strong>The following items have stock issues:</strong></p>
          <ul>
            ${stockErrors.map((error) => `<li>${error}</li>`).join("")}
          </ul>
        </div>`,
        confirmButtonText: "OK",
        confirmButtonColor: "#dc3545",
      });

      // Also show toaster notification
      addToast({
        type: "error",
        title: "Stock Validation Error",
        message: "Please check the quantity values and try again",
      });
      return;
    }
    const saleData = {
      customer_name: data.customer_name,
      customer_email: data.customer_email,
      customer_phone: data.customer_phone,
      sale_date: new Date().toISOString().split("T")[0],
      total_amount: totalAmount,
      total_qty: totalQty,
      items: data.rows.map((row) => ({
        ...row,
        Amount: row.Qty * row.Price,
      })),
      status: "pending" as const,
    };

    // Create the sale
    dispatch(addSaleRequest(saleData));

    // Create stock-out transactions for each item
    data.rows.forEach((row, index) => {
      const stockTransaction = {
        productId: index + 1, // Using index as product ID for demo
        productName: row.Name,
        type: "out" as const,
        quantity: row.Qty,
        unitPrice: row.Price,
        totalAmount: row.Qty * row.Price,
        customerName: data.customer_name,
        notes: `Sale to ${data.customer_name}`,
        transactionDate: new Date().toISOString(),
      };

      dispatch(addStockTransactionRequest(stockTransaction));
    });
  };

  // Handle success/error states
  useEffect(() => {
    if (addError) {
      addToast({
        type: "error",
        title: "Error",
        message: addError,
      });
    }
  }, [addError, addToast]);
  return (
    <div className="container-fluid p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-shadow-transparent mb-0">Add New Sale</h2>
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={() => navigate("/sales/list")}
        >
          Back to Sales List
        </button>
      </div>

      <div className="card shadow">
        <div className="card-body">
          <form onSubmit={handleSubmit(onSubmit as any)}>
            {/* Customer Information Section */}
            <div className="row mb-4">
              <div className="col-12">
                <h5 className="text-secondary mb-3">Customer Information</h5>
              </div>
              <div className="col-md-4">
                <label className="form-label">Customer Name *</label>
                <input
                  type="text"
                  className={`form-control ${
                    errors.customer_name ? "is-invalid" : ""
                  }`}
                  {...register("customer_name")}
                  placeholder="Enter customer name"
                />
                {errors.customer_name && (
                  <div className="invalid-feedback">
                    {errors.customer_name.message}
                  </div>
                )}
              </div>
              <div className="col-md-4">
                <label className="form-label">Customer Email *</label>
                <input
                  type="email"
                  className={`form-control ${
                    errors.customer_email ? "is-invalid" : ""
                  }`}
                  {...register("customer_email")}
                  placeholder="Enter customer email"
                />
                {errors.customer_email && (
                  <div className="invalid-feedback">
                    {errors.customer_email.message}
                  </div>
                )}
              </div>
              <div className="col-md-4">
                <label className="form-label">Customer Phone *</label>
                <input
                  type="text"
                  className={`form-control ${
                    errors.customer_phone ? "is-invalid" : ""
                  }`}
                  {...register("customer_phone")}
                  placeholder="Enter customer phone"
                />
                {errors.customer_phone && (
                  <div className="invalid-feedback">
                    {errors.customer_phone.message}
                  </div>
                )}
              </div>
            </div>

            <hr />

            {/* Products Section */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="text-secondary mb-0">Sale Items</h5>
              <button
                type="button"
                className="btn btn-success btn-sm"
                onClick={addRow}
              >
                <Plus size={16} className="me-1" />
                Add Item
              </button>
            </div>

            <div className="table-responsive">
              <table className="table table-bordered table-hover">
                <thead className="table-dark">
                  <tr>
                    <th>Product Name</th>
                    <th>Category</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Stock Value</th>
                    <th>Amount</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {fields.map((field, index) => {
                    const currentRow = formValues?.[index];
                    const amount =
                      (currentRow?.Qty || 0) * (currentRow?.Price || 0);

                    return (
                      <tr key={field.id}>
                        <td>
                          <input
                            type="text"
                            className={`form-control ${
                              errors?.rows?.[index]?.Name ? "is-invalid" : ""
                            }`}
                            {...register(`rows.${index}.Name`)}
                            placeholder="Enter product name"
                          />
                          {errors?.rows?.[index]?.Name && (
                            <div className="invalid-feedback">
                              {errors.rows[index]?.Name?.message}
                            </div>
                          )}
                        </td>
                        <td>
                          <select
                            className={`form-control ${
                              errors?.rows?.[index]?.Category
                                ? "is-invalid"
                                : ""
                            }`}
                            {...register(`rows.${index}.Category`)}
                          >
                            <option value="">Select Category</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Clothing">Clothing</option>
                            <option value="Books">Books</option>
                            <option value="Home">Home</option>
                            <option value="Sports">Sports</option>
                            <option value="Beauty">Beauty</option>
                          </select>
                          {errors?.rows?.[index]?.Category && (
                            <div className="invalid-feedback">
                              {errors.rows[index]?.Category?.message}
                            </div>
                          )}
                        </td>{" "}
                        <td>
                          <input
                            type="number"
                            className={`form-control ${
                              errors?.rows?.[index]?.Qty ? "is-invalid" : ""
                            }`}
                            {...register(`rows.${index}.Qty`, {
                              valueAsNumber: true,
                            })}
                            placeholder="Enter quantity"
                          />
                          {errors?.rows?.[index]?.Qty && (
                            <div className="invalid-feedback">
                              {errors.rows[index]?.Qty?.message}
                            </div>
                          )}
                        </td>
                        <td>
                          <input
                            type="number"
                            step="0.01"
                            className={`form-control ${
                              errors?.rows?.[index]?.Price ? "is-invalid" : ""
                            }`}
                            {...register(`rows.${index}.Price`, {
                              valueAsNumber: true,
                            })}
                            placeholder="Enter price"
                          />
                          {errors?.rows?.[index]?.Price && (
                            <div className="invalid-feedback">
                              {errors.rows[index]?.Price?.message}
                            </div>
                          )}
                        </td>
                        <td>
                          <input
                            type="number"
                            step="0.01"
                            className={`form-control ${
                              errors?.rows?.[index]?.Stock_Value
                                ? "is-invalid"
                                : ""
                            }`}
                            {...register(`rows.${index}.Stock_Value`, {
                              valueAsNumber: true,
                            })}
                            placeholder="Enter stock value"
                          />
                          {errors?.rows?.[index]?.Stock_Value && (
                            <div className="invalid-feedback">
                              {errors.rows[index]?.Stock_Value?.message}
                            </div>
                          )}
                        </td>
                        <td>
                          <input
                            type="number"
                            className="form-control bg-light fw-bold text-success"
                            value={amount.toFixed(2)}
                            readOnly
                          />
                        </td>
                        <td className="text-center">
                          {fields.length > 1 && (
                            <button
                              type="button"
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => remove(index)}
                              title="Remove Item"
                            >
                              <X size={16} />
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>

                <tfoot className="table-success">
                  <tr>
                    <td colSpan={2} className="text-end fw-bold">
                      Totals:
                    </td>
                    <td className="fw-bold text-primary">{totalQty}</td>
                    <td></td>
                    <td></td>
                    <td className="fw-bold text-success">
                      ${totalAmount.toFixed(2)}
                    </td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Submit Section */}
            <div className="d-flex justify-content-end gap-2 mt-4">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => reset()}
                disabled={addLoading}
              >
                Reset Form
              </button>
              <button
                type="submit"
                className="btn btn-success"
                disabled={addLoading}
              >
                {addLoading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" />
                    Creating Sale...
                  </>
                ) : (
                  "Create Sale"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Search, Trash2, Download, RefreshCw, Star } from "lucide-react";
import type { RootState } from "../../../redux/store";
import {
  fetchProductsRequest,
  deleteProductRequest,
} from "../../../redux/products/ProductAction";
import "./ListProducts.scss";

export function ProductList() {
  const dispatch = useDispatch();
  const { products, loading, error, categories } = useSelector(
    (state: RootState) => state.products
  );

  const [filteredProducts, setFilteredProducts] = useState(products);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProductsRequest());
    }
  }, [dispatch, products.length]);

  useEffect(() => {
    setFilteredProducts(products);
  }, [products]);

  // Search functionality
  const handleSearch = (term: string) => {
    setSearchTerm(term);
    let filtered = products;

    if (term) {
      filtered = filtered.filter(
        (product) =>
          product.title.toLowerCase().includes(term.toLowerCase()) ||
          product.category.toLowerCase().includes(term.toLowerCase()) ||
          product.description.toLowerCase().includes(term.toLowerCase())
      );
    }

    if (categoryFilter) {
      filtered = filtered.filter(
        (product) => product.category === categoryFilter
      );
    }

    setFilteredProducts(filtered);
  };

  // Category filter
  const handleCategoryFilter = (category: string) => {
    setCategoryFilter(category);
    let filtered = products;

    if (searchTerm) {
      filtered = filtered.filter(
        (product) =>
          product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (category) {
      filtered = filtered.filter((product) => product.category === category);
    }

    setFilteredProducts(filtered);
  };

  const handleRefresh = () => {
    dispatch(fetchProductsRequest());
    setSearchTerm("");
    setCategoryFilter("");
    setImageErrors({});
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      dispatch(deleteProductRequest(id));
    }
  };

  const getCategoryBadge = (category: string) => {
    const categoryClass = category.replace(/['\s]/g, "").toLowerCase();
    const badgeClass = `category-badge category-badge--${categoryClass}`;

    return <span className={badgeClass}>{category}</span>;
  };

  const renderStars = (rating: number) => {
    return (
      <div className="stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className="star"
            size={12}
            style={{
              color: star <= rating ? "#ffc107" : "#e0e0e0",
              fill: star <= rating ? "#ffc107" : "none",
            }}
          />
        ))}
        <span className="rating-text">({rating})</span>
      </div>
    );
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  const truncateText = (text: string, maxLength: number) => {
    return text.length > maxLength
      ? text.substring(0, maxLength) + "..."
      : text;
  };

  // Image error handler
  const handleImageError = (productId: number) => {
    setImageErrors((prev) => ({ ...prev, [productId]: true }));
  };

  // Render product image with fallback
  const renderProductImage = (product: any) => {
    if (imageErrors[product.id]) {
      return (
        <div className="product-image-placeholder">
          <span>No Image</span>
        </div>
      );
    }

    return (
      <img
        src={product.image}
        alt={product.title}
        onError={() => handleImageError(product.id)}
        onLoad={() => {
          setImageErrors((prev) => {
            const newState = { ...prev };
            delete newState[product.id];
            return newState;
          });
        }}
      />
    );
  };

  if (loading && products.length === 0) {
    return (
      <div className="product-list">
        <div className="loading-state">
          <RefreshCw className="loading-spin" size={32} />
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-list">
        <div className="error-state">
          <p>Error: {error}</p>
          <button onClick={handleRefresh} className="btn btn--primary">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="product-list">
      {/* Header */}
      <div className="product-header">
        <div className="product-header__top">
          <div className="product-header__info">
            <h2>Products Management</h2>
            <p>Manage and view all products in your inventory</p>
          </div>
          <div className="product-header__actions">
            <button
              onClick={handleRefresh}
              disabled={loading}
              className="btn btn--secondary"
            >
              <RefreshCw className={loading ? "loading-spin" : ""} size={16} />
              {loading ? "Loading..." : "Refresh"}
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="product-filters">
          <div className="product-filters__search">
            <input
              type="text"
              placeholder="Search products by title, category, description..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
            />
            <Search size={18} className="search-icon" />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => handleCategoryFilter(e.target.value)}
            className="product-filters__category"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
          <button className="btn btn--info">
            <Download size={16} />
            Export
          </button>{" "}
        </div>
      </div>

      {/* Products Table */}
      <div className="product-table">
        <div className="product-table__container">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Description</th>
                <th className="text-center">Category</th>
                <th className="text-center">Rating</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="empty-state">
                    {searchTerm || categoryFilter
                      ? "No products found matching your criteria."
                      : "No products available."}
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <div className="product-table__product">
                        {renderProductImage(product)}
                        <div className="product-table__product-info">
                          <div className="title">
                            {truncateText(product.title, 40)}
                          </div>
                          <div className="id">ID: #{product.id}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="product-table__price">
                        {formatPrice(product.price)}
                      </div>
                    </td>
                    <td>
                      <div className="product-table__description">
                        {truncateText(product.description, 60)}
                      </div>
                    </td>
                    <td className="text-center">
                      {getCategoryBadge(product.category)}
                    </td>
                    <td>
                      <div className="product-table__rating">
                        {renderStars(product.rating.rate)}
                        <div className="reviews">
                          {product.rating.count} reviews
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="product-table__actions">
                        <button
                          title="Delete Product"
                          onClick={() => handleDelete(product.id)}
                          className="btn--action delete"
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

        {/* Table Footer */}
        {filteredProducts.length > 0 && (
          <div className="product-table__footer">
            <div>
              Showing {filteredProducts.length} of {products.length} products
            </div>
            <div>
              {searchTerm && (
                <span style={{ marginRight: "16px" }}>
                  Search: "<strong>{searchTerm}</strong>"
                </span>
              )}
              {categoryFilter && (
                <span>
                  Category: <strong>{categoryFilter}</strong>
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

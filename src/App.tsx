import React from "react";
import {
  createBrowserRouter,
  Route,
  createRoutesFromElements,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import { MainLayout } from "./layouts/MainLayout";
import { Home } from "./pages/dashboard/Home";
import { ListUser } from "./pages/dashboard/user/ListUser";
import { ProductList } from "./pages/dashboard/product/ListProducts";
import { AddSales } from "./pages/dashboard/sales/AddSales";
import { ListSales } from "./pages/dashboard/sales/ListSales";
import { SalesDetail } from "./pages/dashboard/sales/SalesDetail";
import { AddPurchase } from "./pages/dashboard/purchase/AddPurchase";
import { ListPurchases } from "./pages/dashboard/purchase/ListPurchases";
import { StockManagement } from "./pages/dashboard/stock/StockManagement";
import Login from "./components/auth/Login";
import { useAuth } from "./hooks/useAuth";
import { ToastProvider } from "./components/Toast/ToastProvider";
import { SidebarProvider } from "./contexts/SidebarContext";
import NotFound from "./pages/NotFound";
import "bootstrap/dist/css/bootstrap.min.css";

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          fontSize: "18px",
          color: "#6c757d",
        }}
      >
        Loading...
      </div>
    );
  }

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

// Public Route Component (redirect to dashboard if already authenticated)
const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          fontSize: "18px",
          color: "#6c757d",
        }}
      >
        Loading...
      </div>
    );
  }

  return !isAuthenticated ? <>{children}</> : <Navigate to="/" replace />;
};

const App: React.FC = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
        {/* Public Routes */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Home />} />
          <Route path="user/list" element={<ListUser />} />
          <Route path="product/list" element={<ProductList />} />
          <Route path="sales/add" element={<AddSales />} />
          <Route path="sales/list" element={<ListSales />} />
          <Route path="sales/view/:id" element={<SalesDetail />} />
          <Route path="purchase/add" element={<AddPurchase />} />
          <Route path="purchase/list" element={<ListPurchases />} />
          <Route path="stock" element={<StockManagement />} />
        </Route>

        {/* 404 Route */}
        <Route path="*" element={<NotFound />} />
      </>
    )
  );

  return (
    <SidebarProvider>
      <ToastProvider>
        <RouterProvider router={router} />
      </ToastProvider>
    </SidebarProvider>
  );
};

export default App;

import { useState } from "react";
import {
  Menu,
  X,
  Search,
  User,
  User2,
  ChevronDown,
  ChevronRight,
  Package,
  ShoppingCart,
  Plus,
  PlusSquare,
  FileText,
  List,
  LogOut,
  Store,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "./Toast/ToastProvider";
import { useNavigate, useLocation } from "react-router-dom";
import { useSidebar } from "../contexts/SidebarContext";

interface SubMenuItem {
  name: string;
  icon: any;
  path: string;
}

interface MenuItem {
  id: string;
  name: string;
  icon: any;
  subItems: SubMenuItem[];
}

export function Navbar() {
  const [profileOpen, setProfileOpen] = useState<boolean>(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const { user, logout, isLoading } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const { sidebarOpen, toggleSidebar } = useSidebar();

  const handleNavigation = (path: string) => {
    navigate(path);
    setProfileOpen(false);
  };

  const handleLogout = async () => {
    try {
      await logout();
      setProfileOpen(false);
      addToast({
        type: "success",
        title: "Logged out successfully",
        message: "You have been logged out of your account.",
      });
      // Redirect to login page or refresh
      window.location.href = "/login";
    } catch (error) {
      console.error("Logout failed:", error);
      addToast({
        type: "error",
        title: "Logout failed",
        message: "An error occurred while logging out. Please try again.",
      });
    }
  };

  const menuItems: MenuItem[] = [
    {
      id: "user",
      name: "User",
      icon: User2,
      subItems: [{ name: "User List", icon: List, path: "/user/list" }],
    },
    {
      id: "product",
      name: "Product",
      icon: Package,
      subItems: [{ name: "Product List", icon: List, path: "/product/list" }],
    },
    {
      id: "sales",
      name: "Sales",
      icon: Store,
      subItems: [
        { name: "Add Sale", icon: Plus, path: "/sales/add" },
        { name: "Sales List", icon: List, path: "/sales/list" },
      ],
    },
    {
      id: "Purchase",
      name: "Purchase",
      icon: ShoppingCart,
      subItems: [
        { name: "Add Purchase", icon: PlusSquare, path: "/purchase/add" },
        { name: "Purchase List", icon: List, path: "/purchase/list" },
      ],
    },
    {
      id: "stock",
      name: "Stock",
      icon: FileText,
      subItems: [{ name: "Stock", icon: PlusSquare, path: "/stock" }],
    },
  ];
  const toggleSubmenu = (id: string): void => {
    setExpandedMenu(expandedMenu === id ? null : id);
  };

  return (
    <div>
      {/* Navbar */}
      <nav
        style={{
          backgroundColor: "white",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          position: "fixed",
          width: "100%",
          top: 0,
          zIndex: 1050,
          padding: "12px 16px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {" "}
            <button
              onClick={toggleSidebar}
              style={{
                padding: "8px",
                border: "none",
                borderRadius: "8px",
                backgroundColor: "transparent",
                cursor: "pointer",
                transition: "background-color 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#f8f9fa")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "transparent")
              }
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h1
              onClick={() => handleNavigation("/")} // Add click handler
              style={{
                fontSize: "20px",
                fontWeight: "bold",
                color: "#212529",
                margin: 0,
                cursor: "pointer", // Add cursor pointer
              }}
            >
              Dashboard
            </h1>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* Search Bar */}
            <div style={{ position: "relative" }} className="d-none d-md-block">
              <input
                type="text"
                placeholder="Search..."
                style={{
                  paddingLeft: "40px",
                  paddingRight: "16px",
                  paddingTop: "8px",
                  paddingBottom: "8px",
                  border: "1px solid #dee2e6",
                  borderRadius: "8px",
                  width: "256px",
                  outline: "none",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#0d6efd")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#dee2e6")}
              />
              <Search
                style={{
                  position: "absolute",
                  left: "12px",
                  top: "10px",
                  color: "#6c757d",
                }}
                size={20}
              />
            </div>

            {/* Profile Dropdown */}
            <div style={{ position: "relative" }}>
              {" "}
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px",
                  border: "none",
                  borderRadius: "8px",
                  backgroundColor: "transparent",
                  cursor: "pointer",
                  transition: "background-color 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#f8f9fa")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "transparent")
                }
              >
                {user?.image ? (
                  <img
                    src={user.image}
                    alt={user.firstName}
                    style={{
                      width: "24px",
                      height: "24px",
                      borderRadius: "50%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <User size={24} style={{ color: "#495057" }} />
                )}
                <span style={{ color: "#495057", fontSize: "14px" }}>
                  {user ? `${user.firstName} ${user.lastName}` : "User"}
                </span>
                <ChevronDown size={16} style={{ color: "#495057" }} />
              </button>
              {profileOpen && (
                <div
                  style={{
                    position: "absolute",
                    right: 0,
                    marginTop: "8px",
                    width: "192px",
                    backgroundColor: "white",
                    borderRadius: "8px",
                    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                    border: "1px solid #dee2e6",
                    paddingTop: "8px",
                    paddingBottom: "8px",
                  }}
                >
                  <a
                    href="#"
                    style={{
                      display: "block",
                      padding: "8px 16px",
                      color: "#495057",
                      textDecoration: "none",
                      transition: "background-color 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor = "#f8f9fa")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor = "transparent")
                    }
                  >
                    Profile
                  </a>
                  <a
                    href="#"
                    style={{
                      display: "block",
                      padding: "8px 16px",
                      color: "#495057",
                      textDecoration: "none",
                      transition: "background-color 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor = "#f8f9fa")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor = "transparent")
                    }
                  >
                    Settings
                  </a>
                  <hr
                    style={{
                      margin: "8px 0",
                      border: "none",
                      borderTop: "1px solid #dee2e6",
                    }}
                  />{" "}
                  <button
                    onClick={handleLogout}
                    disabled={isLoading}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      width: "100%",
                      padding: "8px 16px",
                      color: "#dc3545",
                      background: "none",
                      border: "none",
                      textAlign: "left",
                      cursor: isLoading ? "not-allowed" : "pointer",
                      transition: "background-color 0.2s",
                      opacity: isLoading ? 0.6 : 1,
                    }}
                    onMouseEnter={(e) =>
                      !isLoading &&
                      (e.currentTarget.style.backgroundColor = "#f8f9fa")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor = "transparent")
                    }
                  >
                    <LogOut size={16} />
                    {isLoading ? "Logging out..." : "Logout"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Sidebar */}
      <aside
        style={{
          position: "fixed",
          left: 0,
          top: "64px",
          height: "100%",
          backgroundColor: "white",
          boxShadow: "2px 0 4px rgba(0,0,0,0.1)",
          transition: "all 0.3s",
          zIndex: 1040,
          width: sidebarOpen ? "256px" : "0",
          overflow: "hidden",
        }}
      >
        <div style={{ padding: "16px" }}>
          <nav style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {menuItems.map((item) => (
              <div key={item.id}>
                <button
                  onClick={() => toggleSubmenu(item.id)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px",
                    border: "none",
                    borderRadius: "8px",
                    backgroundColor: "transparent",
                    color: "#495057",
                    cursor: "pointer",
                    transition: "background-color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#f8f9fa")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "transparent")
                  }
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <item.icon size={20} />
                    <span style={{ fontWeight: 500 }}>{item.name}</span>
                  </div>
                  {item.subItems.length > 0 && (
                    <ChevronRight
                      size={16}
                      style={{
                        transition: "transform 0.2s",
                        transform:
                          expandedMenu === item.id
                            ? "rotate(90deg)"
                            : "rotate(0deg)",
                      }}
                    />
                  )}
                </button>

                {/* Submenu */}
                {expandedMenu === item.id && item.subItems.length > 0 && (
                  <div
                    style={{
                      marginLeft: "16px",
                      marginTop: "8px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                    }}
                  >
                    {item.subItems.map((subItem, index) => (
                      <button
                        key={index}
                        onClick={() => handleNavigation(subItem.path)}
                        style={{
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          padding: "8px 16px",
                          borderRadius: "8px",
                          color:
                            location.pathname === subItem.path
                              ? "#0d6efd"
                              : "#6c757d", // Highlight active
                          backgroundColor:
                            location.pathname === subItem.path
                              ? "#e7f1ff"
                              : "transparent", // Active background
                          fontSize: "14px",
                          transition: "background-color 0.2s",
                          border: "none",
                          cursor: "pointer",
                          textAlign: "left",
                        }}
                        onMouseEnter={(e) => {
                          if (location.pathname !== subItem.path) {
                            e.currentTarget.style.backgroundColor = "#f8f9fa";
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (location.pathname !== subItem.path) {
                            e.currentTarget.style.backgroundColor =
                              "transparent";
                          }
                        }}
                      >
                        <subItem.icon size={16} />
                        <span>{subItem.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}{" "}
          </nav>
        </div>
      </aside>
    </div>
  );
}

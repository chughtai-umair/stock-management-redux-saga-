import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Search, Trash2, Download, RefreshCw } from "lucide-react";
import type { RootState, AppDispatch } from "../../../redux/store";
import {
  fetchUsersRequest,
  deleteUserRequest,
} from "../../../redux/user/userAction";
import type { User } from "../../../types";
import Swal from "sweetalert2";

export function ListUser() {
  const dispatch = useDispatch<AppDispatch>();
  const { users, loading, error } = useSelector(
    (state: RootState) => state.users
  );

  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [genderFilter, setGenderFilter] = useState("");

  useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  useEffect(() => {
    applyFilters();
  }, [users, searchTerm, genderFilter]);

  const applyFilters = () => {
    let filtered = users;
    if (searchTerm) {
      filtered = filtered.filter(
        (user) =>
          user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (user.company?.name || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
      );
    }

    if (genderFilter) {
      filtered = filtered.filter((user) => user.gender === genderFilter);
    }

    setFilteredUsers(filtered);
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const handleGenderFilter = (gender: string) => {
    setGenderFilter(gender);
  };

  const handleRefresh = () => {
    dispatch(fetchUsersRequest());
    setSearchTerm("");
    setGenderFilter("");
  };

  const handleDelete = async (id: number, userName: string) => {
    const result = await Swal.fire({
      title: "Delete User?",
      text: `Are you sure you want to delete ${userName}? This action cannot be undone.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, delete!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      dispatch(deleteUserRequest(id));
      Swal.fire({
        title: "Deleted!",
        text: "User has been deleted successfully.",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  if (error) {
    return (
      <div className="container-fluid p-4">
        <div className="alert alert-danger">
          <strong>Error:</strong> {error}
          <button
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
      <div className="container-fluid p-4">
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ height: "400px" }}
        >
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading users...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "8px",
          padding: "20px",
          marginBottom: "20px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                color: "#212529",
                fontSize: "24px",
                fontWeight: "600",
              }}
            >
              Users Management
            </h2>
            <p
              style={{ margin: "4px 0 0", color: "#6c757d", fontSize: "14px" }}
            >
              Manage and view all registered users ({users.length} total)
            </p>
          </div>
          <button
            onClick={handleRefresh}
            disabled={loading}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              backgroundColor: "#6c757d",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: loading ? "not-allowed" : "pointer",
              fontSize: "14px",
            }}
          >
            <RefreshCw size={16} />
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div style={{ position: "relative", minWidth: "300px" }}>
            <input
              type="text"
              placeholder="Search users by name, email, username..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              style={{
                width: "100%",
                padding: "8px 16px 8px 40px",
                border: "1px solid #dee2e6",
                borderRadius: "6px",
                fontSize: "14px",
                outline: "none",
              }}
            />
            <Search
              size={18}
              style={{
                position: "absolute",
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#6c757d",
              }}
            />
          </div>
          <select
            value={genderFilter}
            onChange={(e) => handleGenderFilter(e.target.value)}
            style={{
              padding: "8px 12px",
              border: "1px solid #dee2e6",
              borderRadius: "6px",
              fontSize: "14px",
              outline: "none",
              cursor: "pointer",
            }}
          >
            <option value="">All Genders</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              backgroundColor: "#17a2b8",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      <div
        style={{
          backgroundColor: "white",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          overflow: "hidden",
        }}
      >
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#f8f9fa" }}>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "left",
                    fontWeight: "600",
                    color: "#495057",
                    fontSize: "14px",
                    borderBottom: "1px solid #dee2e6",
                  }}
                >
                  User
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "left",
                    fontWeight: "600",
                    color: "#495057",
                    fontSize: "14px",
                    borderBottom: "1px solid #dee2e6",
                  }}
                >
                  Contact
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "center",
                    fontWeight: "600",
                    color: "#495057",
                    fontSize: "14px",
                    borderBottom: "1px solid #dee2e6",
                  }}
                >
                  Age & Gender
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "left",
                    fontWeight: "600",
                    color: "#495057",
                    fontSize: "14px",
                    borderBottom: "1px solid #dee2e6",
                  }}
                >
                  Company
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "left",
                    fontWeight: "600",
                    color: "#495057",
                    fontSize: "14px",
                    borderBottom: "1px solid #dee2e6",
                  }}
                >
                  Role
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "center",
                    fontWeight: "600",
                    color: "#495057",
                    fontSize: "14px",
                    borderBottom: "1px solid #dee2e6",
                  }}
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    style={{
                      padding: "40px",
                      textAlign: "center",
                      color: "#6c757d",
                    }}
                  >
                    {searchTerm || genderFilter
                      ? "No users found matching your criteria."
                      : "No users available."}
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    style={{ borderBottom: "1px solid #f8f9fa" }}
                  >
                    <td style={{ padding: "12px" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                        }}
                      >
                        <img
                          src={user.image}
                          alt={`${user.firstName} ${user.lastName}`}
                          style={{
                            width: "40px",
                            height: "40px",
                            borderRadius: "50%",
                            objectFit: "cover",
                            border: "2px solid #f8f9fa",
                          }}
                        />
                        <div>
                          <div
                            style={{
                              fontWeight: "500",
                              color: "#212529",
                              fontSize: "14px",
                            }}
                          >
                            {user.firstName} {user.lastName}
                          </div>
                          <div
                            style={{
                              color: "#6c757d",
                              fontSize: "12px",
                              marginTop: "2px",
                            }}
                          >
                            @{user.username}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "12px" }}>
                      <div>
                        <div
                          style={{
                            fontSize: "14px",
                            color: "#212529",
                            marginBottom: "2px",
                          }}
                        >
                          {user.email}
                        </div>
                        <div style={{ fontSize: "12px", color: "#6c757d" }}>
                          {user.phone}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "12px", textAlign: "center" }}>
                      <div style={{ marginBottom: "4px" }}>
                        <span
                          style={{
                            fontSize: "14px",
                            fontWeight: "500",
                            color: "#212529",
                          }}
                        >
                          {user.age} years
                        </span>
                      </div>
                      <span
                        style={{
                          padding: "4px 8px",
                          borderRadius: "12px",
                          border: "1px solid",
                          fontSize: "12px",
                          fontWeight: "500",
                          textTransform: "capitalize",
                          borderColor:
                            user.gender === "male" ? "#1976d2" : "#c2185b",
                          backgroundColor:
                            user.gender === "male" ? "#e3f2fd" : "#fce4ec",
                          color: user.gender === "male" ? "#1976d2" : "#c2185b",
                        }}
                      >
                        {user.gender}
                      </span>
                    </td>{" "}
                    <td style={{ padding: "12px" }}>
                      <div>
                        <div
                          style={{
                            fontSize: "14px",
                            color: "#212529",
                            fontWeight: "500",
                            marginBottom: "2px",
                          }}
                        >
                          {user.company?.name || "N/A"}
                        </div>
                        <div style={{ fontSize: "12px", color: "#6c757d" }}>
                          {user.company?.title || "N/A"}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "12px" }}>
                      <span
                        style={{
                          padding: "4px 8px",
                          borderRadius: "12px",
                          border: "1px solid",
                          fontSize: "12px",
                          fontWeight: "500",
                          textTransform: "capitalize",
                          borderColor:
                            user.role === "admin"
                              ? "#1976d2"
                              : user.role === "moderator"
                              ? "#c2185b"
                              : "#7b1fa2",
                          backgroundColor:
                            user.role === "admin"
                              ? "#e3f2fd"
                              : user.role === "moderator"
                              ? "#fce4ec"
                              : "#f3e5f5",
                          color:
                            user.role === "admin"
                              ? "#1976d2"
                              : user.role === "moderator"
                              ? "#c2185b"
                              : "#7b1fa2",
                        }}
                      >
                        {user.role || "user"}
                      </span>
                    </td>
                    <td style={{ padding: "12px", textAlign: "center" }}>
                      <button
                        onClick={() =>
                          handleDelete(
                            user.id,
                            `${user.firstName} ${user.lastName}`
                          )
                        }
                        style={{
                          padding: "6px 8px",
                          backgroundColor: "#dc3545",
                          color: "white",
                          border: "none",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "12px",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                        title="Delete User"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {filteredUsers.length > 0 && (
        <div
          style={{
            marginTop: "16px",
            padding: "12px 20px",
            backgroundColor: "white",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{ fontSize: "14px", color: "#6c757d", textAlign: "center" }}
          >
            Showing {filteredUsers.length} of {users.length} users
            {(searchTerm || genderFilter) && (
              <span>
                {" "}
                (filtered by{" "}
                {[
                  searchTerm && `search: "${searchTerm}"`,
                  genderFilter && `gender: ${genderFilter}`,
                ]
                  .filter(Boolean)
                  .join(", ")}
                )
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

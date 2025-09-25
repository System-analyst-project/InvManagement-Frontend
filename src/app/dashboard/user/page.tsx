"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart3,
  Settings,
  LogOut,
  Users,
  Menu,
  X,
  Plus,
  Search,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Inventory", href: "/dashboard/products", icon: Package },
  { name: "Orders", href: "/dashboard/orders", icon: ShoppingCart },
  { name: "User", href: "/dashboard/user", icon: Users },
  {name: "Suppliers", href: "/dashboard/supplier", icon: Users },
  { name: "Reports", href: "/dashboard/reports", icon: BarChart3 },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

function SidebarContent({ currentPage }: { currentPage: string }) {
  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-200">
      {/* Logo */}
      <div className="flex items-center h-16 flex-shrink-0 px-4 bg-white border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-black flex items-center justify-center">
            <div className="text-white font-bold text-sm">▶</div>
          </div>
          <span className="text-lg font-bold text-black">INVENTORY</span>
        </div>
      </div>
      {/* User Panel Label */}
      <div className="px-4 py-3">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
          User Panel
        </p>
      </div>
      {/* Navigation */}
      <div className="flex-1 px-2 space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.href;
          return (
            <a
              key={item.name}
              href={item.href}
              className={`${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              } group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200`}
            >
              <Icon
                className={`${
                  isActive ? "text-white" : "text-gray-500"
                } mr-3 flex-shrink-0 h-5 w-5`}
              />
              {item.name}
            </a>
          );
        })}
      </div>
      {/* Log Out Button */}
      <div className="flex-shrink-0 px-2 py-4 border-t border-gray-200">
        <button
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            localStorage.removeItem("username");
            window.location.href = "/";
          }}
          className="group flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 w-full"
        >
          <LogOut className="text-gray-500 mr-3 flex-shrink-0 h-5 w-5" />
          Log Out
        </button>
      </div>
    </div>
  );
}

export default function UserPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<string>("User");
  const [currentPage] = useState<string>("/dashboard/user");
  const [activeTab, setActiveTab] = useState("User List");
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddUser, setShowAddUser] = useState(false);

  // Add User form state
  const [addName, setAddName] = useState("");
  const [addEmail, setAddEmail] = useState("");
  const [addPassword, setAddPassword] = useState("");
  const [addRole, setAddRole] = useState("User");
  const [addLoading, setAddLoading] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);

  // Fetch users from backend
  React.useEffect(() => {
    setLoading(true);
    const token = localStorage.getItem("token");
    fetch("/api/users", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("Failed to fetch users");
        return res.json();
      })
      .then((data) => {
        setUsers(data.users || data); // Adjust according to your API response shape
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredUsers = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  // Add User handler
  async function onAdd(e: React.FormEvent) {
    e.preventDefault();
    setAddLoading(true);
    setAddError(null);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: addName,
          email: addEmail,
          password: addPassword,
          role: addRole,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to add user");
      }
      // Optionally, refresh user list
      setShowAddUser(false);
      setAddName("");
      setAddEmail("");
      setAddPassword("");
      setAddRole("User");
      setAddLoading(false);
      setAddError(null);
      // Refresh users
      setLoading(true);
      const usersRes = await fetch("/api/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const usersData = await usersRes.json();
      setUsers(usersData.users || usersData);
      setLoading(false);
    } catch (err: any) {
      setAddError(err.message || "Failed to add user");
      setAddLoading(false);
    }
  }

  return (
    <div className="h-screen flex overflow-hidden bg-gray-100">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 flex z-40 md:hidden">
          <div
            className="fixed inset-0 bg-gray-600 bg-opacity-75"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
            <div className="absolute top-0 right-0 -mr-12 pt-2">
              <button
                type="button"
                className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                onClick={() => setSidebarOpen(false)}
              >
                <X className="h-6 w-6 text-white" />
              </button>
            </div>
            <SidebarContent currentPage={currentPage} />
          </div>
        </div>
      )}

      {/* Static sidebar for desktop */}
      <div className="hidden md:flex md:flex-shrink-0">
        <div className="flex flex-col w-64">
          <SidebarContent currentPage={currentPage} />
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col w-0 flex-1 overflow-hidden">
        {/* Header */}
        <div className="relative z-10 flex-shrink-0 flex h-16 bg-white shadow">
          <button
            type="button"
            className="px-4 border-r border-gray-200 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 md:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="flex-1 px-4 flex justify-between items-center">
            <div className="flex-1 flex">
              <h1 className="text-2xl font-semibold text-gray-900 flex items-center">
                <Users className="h-8 w-8 mr-3 text-indigo-600" />
                User Management
              </h1>
            </div>
            <div className="ml-4 flex items-center md:ml-6 space-x-4">
              <span className="text-gray-700">Welcome Back, {currentUser}</span>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 relative overflow-y-auto focus:outline-none">
          <div className="p-6 bg-gray-50 min-h-screen">
            {/* Tabs */}
            <div className="flex space-x-2 mb-6">
              <button
                className={`px-4 py-2 rounded-full transition ${
                  activeTab === "User List"
                    ? "bg-gray-200 text-gray-900 font-semibold shadow"
                    : "bg-transparent text-gray-700 font-medium hover:bg-gray-100"
                }`}
                onClick={() => setActiveTab("User List")}
              >
                User List
              </button>
              <button
                className={`px-4 py-2 rounded-full transition ${
                  activeTab === "User Permission"
                    ? "bg-gray-200 text-gray-900 font-semibold shadow"
                    : "bg-transparent text-gray-700 font-medium hover:bg-gray-100"
                }`}
                onClick={() => setActiveTab("User Permission")}
              >
                User Permission
              </button>
            </div>

            {/* Title and Add User */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">User List</h2>
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center space-x-2"
                onClick={() => setShowAddUser(true)}
              >
                <Plus className="h-4 w-4" />
                <span>Add User</span>
              </button>
            </div>

            {/* Search */}
            <div className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search users"
                  className="w-full pl-10 pr-4 py-2 border rounded bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <span className="absolute left-3 top-2.5 text-gray-900">
                  <Search width={16} height={16} />
                </span>
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow border">
              {loading ? (
                <div className="py-10 text-center text-gray-500">Loading users...</div>
              ) : (
                <table className="min-w-full">
                  <thead>
                    <tr className="bg-gray-50 text-gray-700 text-left">
                      <th className="py-3 px-4 font-medium">Name</th>
                      <th className="py-3 px-4 font-medium">Email</th>
                      <th className="py-3 px-4 font-medium">Role</th>
                      <th className="py-3 px-4 font-medium">Status</th>
                      <th className="py-3 px-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((u, idx) => (
                      <tr
                        key={u.email || u.id || idx}
                        className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
                      >
                        <td className="py-3 px-4 text-gray-700">{u.name}</td>
                        <td className="py-3 px-4 text-blue-600">{u.email}</td>
                        <td className="py-3 px-4 text-gray-700">{u.role}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-3 py-1 rounded text-xs font-semibold ${
                              u.status === "Active"
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-200 text-gray-600"
                            }`}
                          >
                            {u.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-blue-600 text-sm">
                          <button className="hover:underline mr-2">Edit</button>
                          <span className="text-gray-400">|</span>
                          <button className="hover:underline ml-2 text-red-500">
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

          {/* Add User Modal */}
          {showAddUser && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-80">
              <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md relative">
                <button
                  className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                  onClick={() => setShowAddUser(false)}
                >
                  <X className="w-6 h-6" />
                </button>
                <h2 className="text-xl font-bold mb-4 text-gray-900">Add User</h2>
                <form onSubmit={onAdd}>
                  <div className="mb-4">
                    <label className="block text-gray-700 mb-1">Name</label>
                    <input
                      type="text"
                      className="w-full border rounded px-3 py-2 text-gray-900"
                      placeholder="Enter name"
                      value={addName}
                      onChange={e => setAddName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      className="w-full border rounded px-3 py-2 text-gray-900"
                      placeholder="Enter email"
                      value={addEmail}
                      onChange={e => setAddEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-700 mb-1">Password</label>
                    <input
                      type="password"
                      className="w-full border rounded px-3 py-2 text-gray-900"
                      placeholder="Enter password"
                      value={addPassword}
                      onChange={e => setAddPassword(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-700 mb-1">Role</label>
                    <select
                      className="w-full border rounded px-3 py-2 text-gray-900"
                      value={addRole}
                      onChange={e => setAddRole(e.target.value)}
                    >
                      <option>User</option>
                      <option>Admin</option>
                    </select>
                  </div>
                  {addError && (
                    <div className="mb-2 text-red-500 text-sm">{addError}</div>
                  )}
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    disabled={addLoading}
                  >
                    {addLoading ? "Adding..." : "Add"}
                  </button>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
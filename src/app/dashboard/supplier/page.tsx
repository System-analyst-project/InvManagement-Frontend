"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  LogOut,
  Eye,
  Plus,
  Box,
  X,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Inventory", href: "/dashboard/products", icon: Package },
  { name: "Orders", href: "/dashboard/orders", icon: ShoppingCart },
  {name : "User", href: "/dashboard/user", icon: Users},
  { name: "Suppliers", href: "/dashboard/supplier", icon: Users },
  { name: "Reports", href: "/dashboard/reports", icon: BarChart3 },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function SupplierPage() {
  const [activeTab, setActiveTab] = useState<"Suppliers" | "Receivers">("Suppliers");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  // Modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);
  const [addForm, setAddForm] = useState({
    name: "",
    contact: "",
    orders: "",
    status: "",
  });

  // Dummy data
  const suppliers = [
    { name: "xxxxxxx", contact: "xxxxxxxx", orders: "xxxxxxxx", status: "xxxxxxxx" },
    { name: "xxxxxxx", contact: "xxxxxxxx", orders: "xxxxxxxx", status: "xxxxxxxx" },
    { name: "xxxxxxx", contact: "xxxxxxxx", orders: "xxxxxxxx", status: "xxxxxxxx" },
  ];
  const receivers = [
    { name: "yyyyyyy", contact: "yyyyyyyy", orders: "yyyyyyyy", status: "yyyyyyyy" },
    { name: "yyyyyyy", contact: "yyyyyyyy", orders: "yyyyyyyy", status: "yyyyyyyy" },
  ];

  const data = activeTab === "Suppliers" ? suppliers : receivers;

  // Add Supplier/Receiver handler
  const onAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddLoading(true);
    setAddError(null);
    // TODO: connect to backend here
    setTimeout(() => {
      setShowAddModal(false);
      setAddForm({ name: "", contact: "", orders: "", status: "" });
      setAddLoading(false);
    }, 1000);
  };

  return (
    <div className="h-screen flex bg-white">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r flex flex-col">
        {/* Logo */}
        <div className="flex items-center h-16 px-4 border-b">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-black flex items-center justify-center">
              <div className="text-white font-bold text-sm">▶</div>
            </div>
            <span className="text-lg font-bold text-black">INVENTORY</span>
          </div>
        </div>
        <div className="px-4 py-3">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            User Panel
          </p>
        </div>
        <nav className="flex-1 px-2 space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = item.name === "Suppliers";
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
        </nav>
        <div className="flex-shrink-0 px-2 py-4 border-t">
          <button
            className="group flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 w-full"
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              localStorage.removeItem("username");
              window.location.href = "/";
            }}
          >
            <LogOut className="text-gray-500 mr-3 flex-shrink-0 h-5 w-5" />
            Log Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-0 md:p-8 bg-white">
        {/* Header */}
        <div className="bg-white h-20 flex items-center px-8 border-b">
          <div className="flex-1">
            <span className="text-2xl font-bold text-gray-900">Suppliers & Receivers</span>
            <div className="text-gray-500 text-sm">
              Manage your suppliers and staff who receive goods
            </div>
          </div>
          <div className="text-sm text-gray-700">Welcome Back, user</div>
        </div>

        {/* Stats */}
        <div className="flex gap-6 mt-8 mb-6">
          <div className="bg-white rounded-xl border shadow-sm flex-1 flex items-center p-6">
            <div className="bg-blue-50 rounded-full p-3 mr-4">
              <Box className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <div className="text-gray-500 text-sm">Active Suppliers</div>
              <div className="text-2xl font-bold text-gray-900">0</div>
            </div>
          </div>
          <div className="bg-white rounded-xl border shadow-sm flex-1 flex items-center p-6">
            <div className="bg-green-50 rounded-full p-3 mr-4">
              <Box className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <div className="text-gray-500 text-sm">Active Receivers</div>
              <div className="text-2xl font-bold text-gray-900">0</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-4">
          <button
            className={`px-4 py-2 rounded-md font-medium ${
              activeTab === "Suppliers"
                ? "bg-gray-200 text-gray-900"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
            onClick={() => setActiveTab("Suppliers")}
          >
            Suppliers
          </button>
          <button
            className={`px-4 py-2 rounded-md font-medium ${
              activeTab === "Receivers"
                ? "bg-gray-200 text-gray-900"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
            onClick={() => setActiveTab("Receivers")}
          >
            Receivers
          </button>
        </div>

        {/* Card */}
        <div className="bg-white rounded-xl border shadow-sm p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              {activeTab}
            </h2>
            <button
              className="bg-blue-600 text-white px-5 py-2 rounded-md flex items-center hover:bg-blue-700"
              onClick={() => setShowAddModal(true)}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add {activeTab.slice(0, -1)}
            </button>
          </div>
          <div className="flex items-center mb-4">
            <div className="relative w-64">
              <input
                type="text"
                placeholder="Search"
                className="w-full pl-10 pr-4 py-2 border rounded bg-gray-50 text-gray-900"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <span className="absolute left-3 top-2.5 text-gray-400">
                <svg width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <circle cx={11} cy={11} r={8} />
                  <line x1={21} y1={21} x2={16.65} y2={16.65} />
                </svg>
              </span>
            </div>
          </div>
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-700 text-left">
                  <th className="py-3 px-4 font-medium">{activeTab.slice(0, -1)}</th>
                  <th className="py-3 px-4 font-medium">Contact Person</th>
                  <th className="py-3 px-4 font-medium">Orders</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.map((s, idx) => (
                  <tr key={idx} className="border-b last:border-b-0">
                    <td className="py-3 px-4">{s.name}</td>
                    <td className="py-3 px-4">{s.contact}</td>
                    <td className="py-3 px-4">{s.orders}</td>
                    <td className="py-3 px-4">{s.status}</td>
                    <td className="py-3 px-4">
                      <button className="flex items-center px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 text-gray-700">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
                {/* Empty rows for visual spacing */}
                {[...Array(7 - data.length)].map((_, idx) => (
                  <tr key={`empty-${idx}`}>
                    <td className="py-6 px-4" colSpan={5}></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="flex justify-between items-center mt-4">
            <button
              className="px-4 py-2 border rounded bg-gray-100 text-gray-700"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </button>
            <span className="text-gray-500 text-sm">Page {page} of 10</span>
            <button
              className="px-4 py-2 border rounded bg-gray-100 text-gray-700"
              disabled={page === 10}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        </div>

        {/* Add Supplier/Receiver Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md relative">
              <button
                className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                onClick={() => setShowAddModal(false)}
              >
                <X className="w-6 h-6" />
              </button>
              <div className="p-6">
                <h2 className="text-xl font-bold mb-4 text-gray-900">
                  Add {activeTab.slice(0, -1)}
                </h2>
                <form onSubmit={onAdd} className="space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-1">
                      {activeTab.slice(0, -1)} Name
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded px-3 py-2 text-gray-900"
                      placeholder={`Enter ${activeTab.slice(0, -1)} name`}
                      value={addForm.name}
                      onChange={e => setAddForm({ ...addForm, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-1">
                      Contact Person
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded px-3 py-2 text-gray-900"
                      placeholder="Enter contact person"
                      value={addForm.contact}
                      onChange={e => setAddForm({ ...addForm, contact: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-1">
                      Orders
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded px-3 py-2 text-gray-900"
                      placeholder="Enter orders"
                      value={addForm.orders}
                      onChange={e => setAddForm({ ...addForm, orders: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-1">
                      Status
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded px-3 py-2 text-gray-900"
                      placeholder="Enter status"
                      value={addForm.status}
                      onChange={e => setAddForm({ ...addForm, status: e.target.value })}
                    />
                  </div>
                  {addError && (
                    <div className="text-red-500 text-sm">{addError}</div>
                  )}
                  <div className="flex justify-end space-x-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowAddModal(false)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={addLoading}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                    >
                      {addLoading ? "Adding..." : `Add ${activeTab.slice(0, -1)}`}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
"use client";

import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Package,
  Tags,
  Users,
  ShoppingCart,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  AlertTriangle,
  DollarSign,
  Search,
  Filter,
  Download,
  Plus,
  MapPin,
  Eye,
  Edit,
  Trash2,
} from "lucide-react";

interface Product {
  id: number;
  name: string;
  sku?: string;
  category?: string;
  quantity: number;
  price?: number;
  location?: string;
  status?: string;
}

interface InventoryStats {
  totalProducts: number;
  lowStockCount: number;
  totalValue: number;
}

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Inventory", href: "/dashboard/products", icon: Package },
  { name: "Orders", href: "/dashboard/orders", icon: ShoppingCart },
  { name: "User", href: "/dashboard/user", icon: Users },
  { name: "Suppliers", href: "/dashboard/supplier", icon: Users },
  { name: "Reports", href: "/dashboard/reports", icon: BarChart3 },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function InventoryPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<string>("");
  const [currentPage] = useState("/dashboard/products");
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [stats, setStats] = useState<InventoryStats>({
    totalProducts: 0,
    lowStockCount: 0,
    totalValue: 0,
  });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All Products");
  const [pageNumber, setPageNumber] = useState(1);
  const [productsPerPage] = useState(10);

  // Add Product Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);
  const [addProductForm, setAddProductForm] = useState({
    name: "",
    sku: "",
    category: "",
    quantity: 0,
    price: 0,
    location: "",
  });

  // Categories from backend
  const [categories, setCategories] = useState<string[]>([]);
  // For create new category modal
  const [showCreateCategory, setShowCreateCategory] = useState(false);
  const [newCategory, setNewCategory] = useState("");

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    if (!token) {
      window.location.href = "/";
      return;
    }

    if (user) {
      try {
        const userData = JSON.parse(user);
        setCurrentUser(userData.firstName || userData.username || "User");
      } catch (e) {
        setCurrentUser("User");
      }
    }

    loadInventoryData();
    loadCategories();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, searchTerm, activeFilter]);

  const loadInventoryData = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      // Fetch products from your backend
      const response = await fetch("http://localhost:8080/api/products", {
        headers,
      });

      if (response.ok) {
        const productsData = await response.json();
        setProducts(productsData);

        // Calculate stats
        const lowStock = productsData.filter((p: Product) => p.quantity < 10);
        const totalValue = productsData.reduce(
          (sum: number, p: Product) => sum + (p.price || 0) * p.quantity,
          0
        );

        setStats({
          totalProducts: productsData.length,
          lowStockCount: lowStock.length,
          totalValue: totalValue,
        });
      } else {
        console.warn("Failed to load products");
        // Fallback data for demo
        const demoProducts = [
          {
            id: 1,
            name: "Leather Sofa Set",
            sku: "LSS001",
            category: "Furniture",
            quantity: 5,
            price: 1200,
            location: "Warehouse A",
            status: "Active",
          },
        ];
        setProducts(demoProducts);
        setStats({
          totalProducts: 1,
          lowStockCount: 1,
          totalValue: 6000,
        });
      }
    } catch (error) {
      console.error("Error loading inventory:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories from backend
  const loadCategories = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;
      const res = await fetch("http://localhost:8080/api/categories", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      if (res.ok) {
        const data = await res.json();
        setCategories(data.categories || data); // adjust according to your API response
      } else {
        setCategories([]);
      }
    } catch (err) {
      setCategories([]);
    }
  };

  const filterProducts = () => {
    let filtered = products;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (product.sku &&
            product.sku.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (product.category &&
            product.category.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Apply category filter
    if (activeFilter === "Low Stock") {
      filtered = filtered.filter((product) => product.quantity < 10);
    }

    setFilteredProducts(filtered);
    setPageNumber(1); // Reset to first page when filtering
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("username");
    window.location.href = "/";
  };

  // Pagination
  const indexOfLastProduct = pageNumber * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  // Add Product Handler
  const onAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddLoading(true);
    setAddError(null);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8080/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(addProductForm),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to add product");
      }
      setShowAddModal(false);
      setAddProductForm({
        name: "",
        sku: "",
        category: "",
        quantity: 0,
        price: 0,
        location: "",
      });
      // reload products
      loadInventoryData();
    } catch (err: any) {
      setAddError(err.message || "Failed to add product");
    } finally {
      setAddLoading(false);
    }
  };

  // Create new category handler
  const onCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory.trim()) return;
    try {
      const token = localStorage.getItem("token");
      await fetch("http://localhost:8080/api/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name: newCategory }),
      });
      setCategories([...categories, newCategory]);
      setAddProductForm({ ...addProductForm, category: newCategory });
      setShowCreateCategory(false);
      setNewCategory("");
    } catch (err) {
      // handle error if needed
    }
  };

  const handleAddProduct = () => {
    setShowAddModal(true);
  };

  const handleEditProduct = (productId: number) => {
    console.log("Edit product:", productId);
  };

  const handleDeleteProduct = (productId: number) => {
    console.log("Delete product:", productId);
  };

  const handleExport = () => {
    console.log("Export clicked");
  };

  const SidebarContent = ({ currentPage }: { currentPage: string }) => {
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
            onClick={handleLogout}
            className="group flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 w-full"
          >
            <LogOut className="text-gray-500 mr-3 flex-shrink-0 h-5 w-5" />
            Log Out
          </button>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="h-screen flex overflow-hidden bg-gray-100">
        <div className="hidden md:flex md:flex-shrink-0">
          <div className="flex flex-col w-64">
            <SidebarContent currentPage={currentPage} />
          </div>
        </div>
        <div className="flex-1 p-6">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-white p-6 rounded-lg shadow h-32"
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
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
                <Package className="h-8 w-8 mr-3 text-indigo-600" />
                Inventory Management
              </h1>
            </div>

            <div className="ml-4 flex items-center md:ml-6 space-x-4">
              <span className="text-gray-700">Welcome, {currentUser}</span>
              <button
                onClick={handleLogout}
                className="flex items-center px-3 py-2 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 relative overflow-y-auto focus:outline-none">
          <div className="p-6 bg-gray-50">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900">
                Inventory Management
              </h1>
              <p className="text-gray-600">
                Manage your product inventory and track stock levels
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-lg p-6 shadow-sm border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">
                      Total Product
                    </p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">
                      {stats.totalProducts}
                    </p>
                  </div>
                  <Package className="h-12 w-12 text-blue-600" />
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">
                      Low Stock
                    </p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">
                      {stats.lowStockCount}
                    </p>
                  </div>
                  <AlertTriangle className="h-12 w-12 text-orange-600" />
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">
                      Total Value
                    </p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">
                      {stats.totalValue.toLocaleString()}
                    </p>
                  </div>
                  <DollarSign className="h-12 w-12 text-green-600" />
                </div>
              </div>
            </div>

            {/* Filters and Controls */}
            <div className="bg-white rounded-lg shadow-sm border mb-6">
              <div className="p-4 border-b">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setActiveFilter("All Products")}
                    className={`px-4 py-2 rounded-md text-sm font-medium ${
                      activeFilter === "All Products"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    All Products
                  </button>
                  <button
                    onClick={() => setActiveFilter("Low Stock")}
                    className={`px-4 py-2 rounded-md text-sm font-medium ${
                      activeFilter === "Low Stock"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Low Stock
                  </button>
                </div>
              </div>

              <div className="p-4">
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Products
                  </h2>

                  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    {/* Search */}
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
                      />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <button
                        onClick={handleAddProduct}
                        className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Product
                      </button>

                      <button
                        onClick={handleExport}
                        className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-lg shadow-sm border">
              {currentProducts.length > 0 ? (
                <>
                  {/* Table Header */}
                  <div className="grid grid-cols-7 gap-4 p-4 border-b bg-gray-50 text-sm font-medium text-gray-700">
                    <div>Products</div>
                    <div>Product Id</div>
                    <div>Category</div>
                    <div>Quantity</div>
                    <div>Price</div>
                    <div>Location</div>
                    <div>Actions</div>
                  </div>

                  {/* Table Body */}
                  <div className="divide-y divide-gray-200">
                    {currentProducts.map((product) => (
                      <div
                        key={product.id}
                        className="grid grid-cols-7 gap-4 p-4 hover:bg-gray-50 text-sm"
                      >
                        <div className="font-medium text-gray-900">
                          {product.name}
                        </div>
                        <div className="text-gray-600">
                          {product.sku || `ID-${product.id}`}
                        </div>
                        <div className="text-gray-600">
                          {product.category || "N/A"}
                        </div>
                        <div className="text-gray-900 font-medium">
                          {product.quantity}
                        </div>
                        <div className="text-gray-900">
                          ${product.price?.toLocaleString() || "N/A"}
                        </div>
                        <div className="text-green-600">
                          {product.location || "N/A"}
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditProduct(product.id)}
                            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                            title="Edit"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex items-center justify-between px-4 py-3 border-t">
                      <div className="text-sm text-gray-700">
                        Page {pageNumber} of {totalPages}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            setPageNumber(Math.max(1, pageNumber - 1))
                          }
                          disabled={pageNumber === 1}
                          className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                        >
                          Previous
                        </button>
                        <button
                          onClick={() =>
                            setPageNumber(Math.min(totalPages, pageNumber + 1))
                          }
                          disabled={pageNumber === totalPages}
                          className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="p-8 text-center">
                  <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No products found
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {searchTerm || activeFilter === "Low Stock"
                      ? "No products match your current filters."
                      : "Start by adding products to your inventory."}
                  </p>
                  <button
                    onClick={handleAddProduct}
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Product
                  </button>
                </div>
              )}
            </div>

            {/* Add Product Modal */}
            {showAddModal && (
              <div className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center p-4 z-50">
                <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
                  <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <h2 className="text-xl font-bold text-gray-900">Add Product</h2>
                    <button
                      onClick={() => setShowAddModal(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="h-6 w-6" />
                    </button>
                  </div>
                  <form onSubmit={onAddProduct} className="p-6 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                        value={addProductForm.name}
                        onChange={e => setAddProductForm({ ...addProductForm, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">SKU</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                        value={addProductForm.sku}
                        onChange={e => setAddProductForm({ ...addProductForm, sku: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                      <select
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                        value={addProductForm.category}
                        onChange={e => {
                          if (e.target.value === "__create__") {
                            setShowCreateCategory(true);
                          } else {
                            setAddProductForm({ ...addProductForm, category: e.target.value });
                          }
                        }}
                        required
                      >
                        <option value="">Select category</option>
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                        <option value="__create__" className="text-blue-600 font-bold">+ Create new category</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Quantity *</label>
                      <input
                        type="number"
                        min={0}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                        value={addProductForm.quantity}
                        onChange={e => setAddProductForm({ ...addProductForm, quantity: Number(e.target.value) })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                      <input
                        type="number"
                        min={0}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                        value={addProductForm.price}
                        onChange={e => setAddProductForm({ ...addProductForm, price: Number(e.target.value) })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                        value={addProductForm.location}
                        onChange={e => setAddProductForm({ ...addProductForm, location: e.target.value })}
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
                        {addLoading ? "Adding..." : "Add Product"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Create Category Modal */}
            {showCreateCategory && (
              <div className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center p-4 z-50">
                <div className="bg-white rounded-lg shadow-xl w-full max-w-sm">
                  <div className="flex items-center justify-between p-4 border-b border-gray-200">
                    <h2 className="text-lg font-bold text-gray-900">Create New Category</h2>
                    <button
                      onClick={() => setShowCreateCategory(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="h-6 w-6" />
                    </button>
                  </div>
                  <form onSubmit={onCreateCategory} className="p-4 space-y-4">
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-700"
                      placeholder="Category name"
                      value={newCategory}
                      onChange={e => setNewCategory(e.target.value)}
                      required
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowCreateCategory(false)}
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                      >
                        Create
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
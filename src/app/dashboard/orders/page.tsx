"use client";

import React, { useState, useEffect } from "react";
import {
  Package,
  Search,
  Filter,
  Download,
  Plus,
  Eye,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  LayoutDashboard,
  ShoppingCart,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  Users,
} from "lucide-react";

interface Order {
  id: string | number;
  orderId: string;
  status: "PENDING" | "APPROVED" | "DELIVERED" | "CANCELLED" | "COMPLETED";
  orderType: "WITHDRAWAL" | "PURCHASE" | "RETURN";
  totalAmount: number;
  orderDate: string;
  customerSupplier?: string;
}

interface Product {
  id: number;
  name: string;
  sku: string;
  price: number;
  quantity: number;
}

interface OrderItem {
  productId: number;
  quantity: number;
  unitPrice: number;
}

interface CreateOrderForm {
  customerSupplier: string;
  orderType: "WITHDRAWAL" | "PURCHASE" | "RETURN";
  notes: string;
  orderItems: OrderItem[];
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

const OrdersPage: React.FC = () => {
  // Main state
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<string>("");
  const [currentPage] = useState<string>("/dashboard/orders");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [typeFilter, setTypeFilter] = useState<string>("");
  const [currentPageNum, setCurrentPageNum] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [totalElements, setTotalElements] = useState<number>(0);
  const [pageSize] = useState<number>(10);
  const [statistics, setStatistics] = useState({
    totalOrders: 0,
    deliveredOrders: 0,
    totalValue: 0,
  });

  // Create Order Modal State
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);
  const [createLoading, setCreateLoading] = useState<boolean>(false);
  const [createError, setCreateError] = useState<string>("");
  const [products, setProducts] = useState<Product[]>([]);
  const [createOrderForm, setCreateOrderForm] = useState<CreateOrderForm>({
    customerSupplier: "",
    orderType: "WITHDRAWAL",
    notes: "",
    orderItems: [],
  });
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [itemQuantity, setItemQuantity] = useState<number>(1);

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

    fetchOrders();
    fetchStatistics();
    fetchProducts();
  }, []);

  // Fetch orders from backend
  const fetchOrders = async (page = 0, search = "", status = "", type = "") => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        size: pageSize.toString(),
        sortBy: "orderDate",
        sortDir: "desc",
      });

      if (search) params.append("search", search);
      if (status) params.append("status", status);
      if (type) params.append("type", type);

      const response = await fetch(
        `http://localhost:8080/api/orders?${params}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setOrders(data.content);
        setCurrentPageNum(data.number);
        setTotalPages(data.totalPages);
        setTotalElements(data.totalElements);
      } else {
        setError("Failed to fetch orders");
      }
    } catch (err) {
      setError("Network error. Please check if backend is running.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch order statistics
  const fetchStatistics = async () => {
    try {
      const response = await fetch(
        "http://localhost:8080/api/orders/statistics",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setStatistics(data);
      }
    } catch (err) {
      console.error("Failed to fetch statistics:", err);
    }
  };

  // Fetch products for create order modal
  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/products", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      }
    } catch (err) {
      console.error("Failed to fetch products:", err);
    }
  };

  // Create new order
  const handleCreateOrder = async () => {
    if (
      !createOrderForm.customerSupplier ||
      createOrderForm.orderItems.length === 0
    ) {
      setCreateError(
        "Please fill in all required fields and add at least one item"
      );
      return;
    }

    setCreateLoading(true);
    setCreateError("");

    try {
      let userId = null;

      // Try to get user ID from localStorage
      const userStr = localStorage.getItem("user");
      if (userStr) {
        try {
          const user = JSON.parse(userStr);
          userId = user.id;
        } catch (parseError) {
          console.warn("Failed to parse user data from localStorage");
        }
      }

      // If no user ID found, use fallback
      if (!userId) {
        console.warn(
          "No user ID found in localStorage, using fallback user ID 1"
        );
        userId = 1; // Temporary fallback for testing
      }

      console.log("Using userId:", userId);

      const orderData = {
        customerSupplier: createOrderForm.customerSupplier,
        orderType: createOrderForm.orderType,
        notes: createOrderForm.notes,
        orderItems: createOrderForm.orderItems.map((item) => ({
          product: { id: item.productId }, // Changed back to this format
          quantity: item.quantity,
          unitPrice: item.unitPrice,
        })),
      };

      console.log("Creating order with userId:", userId);
      console.log("Order data:", orderData);

      const response = await fetch(
        `http://localhost:8080/api/orders?userId=${userId}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(orderData),
        }
      );

      if (response.ok) {
        setShowCreateModal(false);
        setCreateOrderForm({
          customerSupplier: "",
          orderType: "WITHDRAWAL",
          notes: "",
          orderItems: [],
        });
        fetchOrders(currentPageNum, searchTerm, statusFilter, typeFilter);
        fetchStatistics();
      } else {
        const errorData = await response.json();
        setCreateError(errorData.message || "Failed to create order");
      }
    } catch (err) {
      console.error("Error creating order:", err);
      setCreateError("Network error while creating order");
    } finally {
      setCreateLoading(false);
    }
  };

  // Add item to order
  const addItemToOrder = () => {
    if (!selectedProduct || itemQuantity <= 0) {
      setCreateError("Please select a product and enter a valid quantity");
      return;
    }

    const product = products.find((p) => p.id === selectedProduct);
    if (!product) return;

    // Check if item already exists in order
    const existingItemIndex = createOrderForm.orderItems.findIndex(
      (item) => item.productId === selectedProduct
    );

    if (existingItemIndex >= 0) {
      // Update existing item
      const updatedItems = [...createOrderForm.orderItems];
      updatedItems[existingItemIndex].quantity += itemQuantity;
      setCreateOrderForm({
        ...createOrderForm,
        orderItems: updatedItems,
      });
    } else {
      // Add new item
      const newItem: OrderItem = {
        productId: selectedProduct,
        quantity: itemQuantity,
        unitPrice: product.price,
      };

      setCreateOrderForm({
        ...createOrderForm,
        orderItems: [...createOrderForm.orderItems, newItem],
      });
    }

    // Reset selections
    setSelectedProduct(null);
    setItemQuantity(1);
    setCreateError("");
  };

  // Remove item from order
  const removeItemFromOrder = (productId: number) => {
    setCreateOrderForm({
      ...createOrderForm,
      orderItems: createOrderForm.orderItems.filter(
        (item) => item.productId !== productId
      ),
    });
  };

  // Calculate total amount
  const calculateTotal = () => {
    return createOrderForm.orderItems.reduce(
      (total, item) => total + item.quantity * item.unitPrice,
      0
    );
  };

  // Update order status
  const updateOrderStatus = async (
    orderId: string | number,
    newStatus: string
  ) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/orders/${orderId}/status`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      if (response.ok) {
        fetchOrders(currentPageNum, searchTerm, statusFilter, typeFilter);
        fetchStatistics();
      } else {
        setError("Failed to update order status");
      }
    } catch (err) {
      setError("Network error while updating status");
    }
  };

  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPageNum(0);
    fetchOrders(0, searchTerm, statusFilter, typeFilter);
  };

  // Handle filter changes
  const handleFilterChange = (filterType: "status" | "type", value: string) => {
    if (filterType === "status") {
      setStatusFilter(value);
      fetchOrders(0, searchTerm, value, typeFilter);
    } else if (filterType === "type") {
      setTypeFilter(value);
      fetchOrders(0, searchTerm, statusFilter, value);
    }
    setCurrentPageNum(0);
  };

  // Handle pagination
  const handlePageChange = (newPage: number) => {
    setCurrentPageNum(newPage);
    fetchOrders(newPage, searchTerm, statusFilter, typeFilter);
  };

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  // Get status badge class
  const getStatusBadge = (status: string) => {
    const statusClasses: { [key: string]: string } = {
      PENDING: "bg-yellow-100 text-yellow-800",
      APPROVED: "bg-blue-100 text-blue-800",
      DELIVERED: "bg-green-100 text-green-800",
      CANCELLED: "bg-red-100 text-red-800",
      COMPLETED: "bg-purple-100 text-purple-800",
    };
    return statusClasses[status] || "bg-gray-100 text-gray-800";
  };

  const getTypeBadge = (type: string) => {
    const typeClasses: { [key: string]: string } = {
      WITHDRAWAL: "bg-orange-100 text-orange-800",
      PURCHASE: "bg-blue-100 text-blue-800",
      RETURN: "bg-green-100 text-green-800",
    };
    return typeClasses[type] || "bg-gray-100 text-gray-800";
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("username");
    window.location.href = "/";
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
                <ShoppingCart className="h-8 w-8 mr-3 text-indigo-600" />
                Order Management
              </h1>
            </div>

            <div className="ml-4 flex items-center md:ml-6 space-x-4">
              <span className="text-gray-700">Welcome Back, {currentUser}</span>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 relative overflow-y-auto focus:outline-none">
          <div className="p-6 bg-gray-50">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900">
                Order Management
              </h1>
              <p className="text-gray-600">
                Track purchase orders and project usage
              </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Total Orders */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-3 rounded-full bg-blue-100">
                    <Package className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">
                      Total Order
                    </p>
                    <p className="text-3xl font-bold text-gray-900">
                      {statistics.totalOrders}
                    </p>
                  </div>
                </div>
              </div>

              {/* Delivered Orders */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-3 rounded-full bg-green-100">
                    <Package className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">
                      Delivered
                    </p>
                    <p className="text-3xl font-bold text-gray-900">
                      {statistics.deliveredOrders}
                    </p>
                  </div>
                </div>
              </div>

              {/* Total Value */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-3 rounded-full bg-purple-100">
                    <Package className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">
                      Total Value
                    </p>
                    <p className="text-3xl font-bold text-gray-900">
                      {formatCurrency(statistics.totalValue)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-lg shadow">
              {/* Table Header */}
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-medium text-gray-900">Orders</h2>
                  <div className="flex items-center space-x-4">
                    {/* Search */}
                    <form
                      onSubmit={handleSearch}
                      className="flex items-center space-x-2"
                    >
                      <div className="relative">
                        <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="Search"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                        />
                      </div>
                    </form>

                    {/* Filters */}
                    <select
                      value={statusFilter}
                      onChange={(e) =>
                        handleFilterChange("status", e.target.value)
                      }
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                    >
                      <option value="">All Status</option>
                      <option value="PENDING">Pending</option>
                      <option value="APPROVED">Approved</option>
                      <option value="DELIVERED">Delivered</option>
                      <option value="CANCELLED">Cancelled</option>
                      <option value="COMPLETED">Completed</option>
                    </select>

                    <select
                      value={typeFilter}
                      onChange={(e) =>
                        handleFilterChange("type", e.target.value)
                      }
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                    >
                      <option value="">All Types</option>
                      <option value="WITHDRAWAL">Withdrawal</option>
                      <option value="PURCHASE">Purchase</option>
                      <option value="RETURN">Return</option>
                    </select>

                    <button
                      onClick={() => setShowCreateModal(true)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Create order</span>
                    </button>

                    <button className="px-4 py-2 border border-gray-300 rounded-lg flex items-center space-x-2 hover:bg-gray-50 text-gray-700">
                      <Filter className="h-4 w-4" />
                      <span>Filters</span>
                    </button>

                    <button className="px-4 py-2 border border-gray-300 rounded-lg flex items-center space-x-2 hover:bg-gray-50 text-gray-700">
                      <Download className="h-4 w-4" />
                      <span>Export</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="px-6 py-4 bg-red-50 border-l-4 border-red-400">
                  <p className="text-red-700">{error}</p>
                </div>
              )}

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Order ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Customer/Supplier
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Order Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Total Amount
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Order Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {orders.map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {order.orderId}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {order.customerSupplier || "N/A"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeBadge(
                              order.orderType
                            )}`}
                          >
                            {order.orderType}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <select
                            value={order.status}
                            onChange={(e) =>
                              updateOrderStatus(order.id, e.target.value)
                            }
                            className={`text-xs font-semibold rounded-full px-2 py-1 border-0 focus:ring-2 focus:ring-blue-500 ${getStatusBadge(
                              order.status
                            )}`}
                          >
                            <option value="PENDING">PENDING</option>
                            <option value="APPROVED">APPROVED</option>
                            <option value="DELIVERED">DELIVERED</option>
                            <option value="CANCELLED">CANCELLED</option>
                            <option value="COMPLETED">COMPLETED</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {formatCurrency(order.totalAmount)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {formatDate(order.orderDate)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <div className="flex items-center space-x-2">
                            <button className="text-blue-600 hover:text-blue-900">
                              <Eye className="h-4 w-4" />
                            </button>
                            <button className="text-green-600 hover:text-green-900">
                              <Edit className="h-4 w-4" />
                            </button>
                            <button className="text-red-600 hover:text-red-900">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Page {currentPageNum + 1} of {totalPages} ({totalElements}{" "}
                  total)
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handlePageChange(currentPageNum - 1)}
                    disabled={currentPageNum === 0}
                    className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 text-gray-700"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => handlePageChange(currentPageNum + 1)}
                    disabled={currentPageNum >= totalPages - 1}
                    className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 text-gray-700"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Create Order Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">
                Create New Order
              </h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {/* Order Details Form */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Customer/Supplier */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Customer/Supplier *
                  </label>
                  <input
                    type="text"
                    value={createOrderForm.customerSupplier}
                    onChange={(e) =>
                      setCreateOrderForm({
                        ...createOrderForm,
                        customerSupplier: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                    placeholder="Enter department or person"
                    required
                  />
                </div>

                {/* Order Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Order Type *
                  </label>
                  <select
                    value={createOrderForm.orderType}
                    onChange={(e) =>
                      setCreateOrderForm({
                        ...createOrderForm,
                        orderType: e.target.value as
                          | "WITHDRAWAL"
                          | "PURCHASE"
                          | "RETURN",
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                  >
                    <option value="WITHDRAWAL">Withdrawal</option>
                    <option value="PURCHASE">Purchase</option>
                    <option value="RETURN">Return</option>
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes
                </label>
                <textarea
                  value={createOrderForm.notes}
                  onChange={(e) =>
                    setCreateOrderForm({
                      ...createOrderForm,
                      notes: e.target.value,
                    })
                  }
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                  placeholder="Enter any additional notes"
                />
              </div>

              {/* Add Items Section */}
              <div className="border border-gray-200 rounded-lg p-4 mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Add Items
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  {/* Product Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Product
                    </label>
                    <select
                      value={selectedProduct || ""}
                      onChange={(e) =>
                        setSelectedProduct(Number(e.target.value) || null)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                    >
                      <option value="">Select a product</option>
                      {products.map((product) => (
                        <option key={product.id} value={product.id}>
                          {product.name} (${product.price}) - Stock:{" "}
                          {product.quantity}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Quantity */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={itemQuantity}
                      onChange={(e) => setItemQuantity(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                    />
                  </div>

                  {/* Add Button */}
                  <div className="flex items-end">
                    <button
                      onClick={addItemToOrder}
                      className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      Add Item
                    </button>
                  </div>
                </div>
              </div>

              {/* Order Items List */}
              {createOrderForm.orderItems.length > 0 && (
                <div className="border border-gray-200 rounded-lg p-4 mb-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Order Items
                  </h3>

                  <div className="space-y-2">
                    {createOrderForm.orderItems.map((item, index) => {
                      const product = products.find(
                        (p) => p.id === item.productId
                      );
                      return (
                        <div
                          key={index}
                          className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
                        >
                          <div className="flex-1">
                            <span className="font-medium">{product?.name}</span>
                            <span className="text-gray-600 ml-2">
                              Qty: {item.quantity} × ${item.unitPrice} = $
                              {(item.quantity * item.unitPrice).toFixed(2)}
                            </span>
                          </div>
                          <button
                            onClick={() => removeItemFromOrder(item.productId)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Total */}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-medium">Total:</span>
                      <span className="text-xl font-bold text-blue-600">
                        ${calculateTotal().toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {createError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-700 text-sm">{createError}</p>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateOrder}
                disabled={
                  createLoading || createOrderForm.orderItems.length === 0
                }
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {createLoading ? "Creating..." : "Create Order"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersPage;

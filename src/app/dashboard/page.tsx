"use client";


// Add these interfaces at the top of your file
interface Product {
    id: number;
    name: string;
    quantity: number;
    price?: number;
    sku?: string;
    category?: string;
    status?: string;
  }
  
  interface DashboardStats {
    totalProducts: number;
    totalCategories: number;
    totalUsers: number;
    lowStockCount: number;
    lowStockItems: Product[];
    recentProducts: Product[];
  }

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
} from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

interface DashboardStats {
  totalProducts: number;
  totalCategories: number;
  totalUsers: number;
  lowStockCount: number;
  lowStockItems: Product[];
  recentProducts: Product[];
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

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<string>("");
  const [currentPage, setCurrentPage] = useState("/dashboard");
  const [dashboardStats, setDashboardStats] = useState<DashboardStats>({
    totalProducts: 0,
    totalCategories: 0,
    totalUsers: 0,
    lowStockCount: 0,
    lowStockItems: [],
    recentProducts: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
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

    setCurrentPage(window.location.pathname);

    // Load dashboard data from backend
    loadDashboardData(token);
  }, []);

  const loadDashboardData = async (token: string) => {
    try {
      console.log("Loading dashboard data from backend...");

      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      // Try to fetch data from your existing endpoints
      const fetchData = async (url: string) => {
        try {
          const response = await fetch(`http://localhost:8080${url}`, {
            headers,
          });
          if (response.ok) {
            return await response.json();
          }
          return null;
        } catch (error) {
          console.warn(`Failed to fetch ${url}:`, error);
          return null;
        }
      };

      // Fetch data from your existing API endpoints
      const [products, categories, users] = await Promise.all([
        fetchData("/api/products"),
        fetchData("/api/categories"),
        fetchData("/api/users"),
      ]);

      // Process the data only if it exists
      const stats: DashboardStats = {
        totalProducts: 0,
        totalCategories: 0,
        totalUsers: 0,
        lowStockCount: 0,
        lowStockItems: [],
        recentProducts: [],
      };

      if (products && Array.isArray(products)) {
        stats.totalProducts = products.length;

        // Filter low stock items (quantity < 10)
        const lowStock = products.filter(
          (p: Product) => p.quantity && p.quantity < 10
        );
        stats.lowStockCount = lowStock.length;
        stats.lowStockItems = lowStock.slice(0, 5); // Show top 5

        // Get recent products (last 5)
        stats.recentProducts = products.slice(-5).reverse();
      }

      if (categories && Array.isArray(categories)) {
        stats.totalCategories = categories.length;
      }

      if (users && Array.isArray(users)) {
        stats.totalUsers = users.length;
      }

      setDashboardStats(stats);
      console.log("Dashboard stats loaded:", stats);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("username");
    window.location.href = "/";
  };

  // Dashboard Overview Component
  const DashboardOverview = () => {
    if (loading) {
      return (
        <div className="p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="bg-white p-6 rounded-lg shadow h-24"
                ></div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Dashboard Overview
          </h2>
          <p className="text-gray-600">
            Overview of your inventory, orders, and projects
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Products */}
          <div className="bg-white rounded-lg p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">
                  Total Products
                </p>
                <p className="text-3xl font-bold text-gray-900 mt-1">
                  {dashboardStats.totalProducts.toLocaleString()}
                </p>
                <p className="text-blue-500 text-sm mt-1">From database</p>
              </div>
              <Package className="h-12 w-12 text-blue-600" />
            </div>
          </div>

          {/* Total Categories */}
          {dashboardStats.totalCategories > 0 && (
            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">
                    Categories
                  </p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">
                    {dashboardStats.totalCategories}
                  </p>
                  <p className="text-blue-500 text-sm mt-1">
                    Product categories
                  </p>
                </div>
                <Tags className="h-12 w-12 text-green-600" />
              </div>
            </div>
          )}

          {/* Low Stock */}
          {dashboardStats.lowStockCount > 0 && (
            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Low Stock</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">
                    {dashboardStats.lowStockCount}
                  </p>
                  <p className="text-orange-500 text-sm mt-1">
                    Quantity &lt; 10
                  </p>
                </div>
                <AlertTriangle className="h-12 w-12 text-orange-600" />
              </div>
            </div>
          )}

          {/* Total Users */}
          {dashboardStats.totalUsers > 0 && (
            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">
                    Total Users
                  </p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">
                    {dashboardStats.totalUsers}
                  </p>
                  <p className="text-blue-500 text-sm mt-1">System users</p>
                </div>
                <Users className="h-12 w-12 text-purple-600" />
              </div>
            </div>
          )}
        </div>

        {/* Content Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Low Stock Items */}
          {dashboardStats.lowStockItems.length > 0 && (
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-6 border-b">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  <h3 className="text-lg font-semibold">Low Stock Alerts</h3>
                </div>
              </div>
              <div className="p-6 space-y-4">
                {dashboardStats.lowStockItems.map((item: Product) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200"
                  >
                    <div>
                      <h4 className="font-medium text-gray-900">{item.name}</h4>
                      <p className="text-sm text-gray-600">
                        {item.sku && `SKU: ${item.sku}`}{" "}
                        {item.category && `| ${item.category}`}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium">
                        Qty: {item.quantity}
                      </span>
                      <span className="block bg-red-500 text-white text-xs px-2 py-1 rounded mt-1">
                        Low Stock
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recent Products */}
          {dashboardStats.recentProducts.length > 0 && (
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-6 border-b">
                <div className="flex items-center space-x-2">
                  <Package className="h-5 w-5 text-blue-500" />
                  <h3 className="text-lg font-semibold">Recent Products</h3>
                </div>
              </div>
              <div className="p-6 space-y-4">
                {dashboardStats.recentProducts.map((product: Product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between"
                  >
                    <div>
                      <h4 className="font-medium text-gray-900">
                        {product.name}
                      </h4>
                      <p className="text-sm text-gray-600">
                        Quantity: {product.quantity}{" "}
                        {product.price && `| $${product.price}`}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-800">
                        {product.status || "Active"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* No Data Message */}
        {!loading && dashboardStats.totalProducts === 0 && (
          <div className="bg-white rounded-lg shadow-sm border p-6 text-center">
            <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No Data Available
            </h3>
            <p className="text-gray-600">
              Start by adding products to your inventory to see dashboard
              statistics.
            </p>
          </div>
        )}
      </div>
    );
  };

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
          {currentPage === "/dashboard" ? <DashboardOverview /> : children}
        </main>
      </div>
    </div>
  );
}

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

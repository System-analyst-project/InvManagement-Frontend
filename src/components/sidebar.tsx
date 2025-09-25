"use client";
import {
  Squares2X2Icon,
  ClipboardDocumentListIcon,
  ShoppingCartIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon
} from "@heroicons/react/24/outline";
import { usePathname } from "next/navigation";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col items-center justify-center">
        {/* Page content here */}
        <label
          htmlFor="my-drawer-2"
          className="btn btn-primary drawer-button lg:hidden"
        >
          Open drawer
        </label>
      </div>
      <div className="drawer-side">
        <label
          htmlFor="my-drawer-2"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <ul className="menu bg-white text-gray-800 min-h-full w-72 p-4 gap-2">
          {/* Sidebar content here */}
          <li>
            <a
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                pathname === "/dashboard" ? "bg-[#1389D8] text-white" : "hover:bg-gray-200"
              }`}
              href="/dashboard"
            >
              <Squares2X2Icon
                className={`w-6 h-6 ${
                  pathname === "/dashboard" ? "text-white" : "text-blue-500"
                }`}
              />
              <span className="text-lg font-semibold">Dashboard</span>
            </a>
          </li>
          <li>
            <a
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-100 transition"
              href="/inventory"
            >
              <ClipboardDocumentListIcon className="w-6 h-6 text-[#84828A]" />
              <span className="text-lg font-semibold text-[#84828A]">Inventory</span>
            </a>
          </li>
          <li>
            <a
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-100 transition"
              href="/order"
            >
              <ShoppingCartIcon className="w-6 h-6 text-[#84828A]" />
              <span className="text-lg font-semibold text-[#84828A]">Order</span>
            </a>
          </li>
          <li>
            <a
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-100 transition"
              href="/supplier"
            >
              <ChartBarIcon className="w-6 h-6 text-[#84828A]" />
              <span className="text-lg font-semibold text-[#84828A]">Supplier</span>
            </a>
          </li>
          <li>
            <a
              className="flex items-center gap-3 px-3 py-2 mt-130 rounded-lg hover:bg-blue-100 transition"
              href="/settings"
            >
              <Cog6ToothIcon className="w-6 h-6 text-[#84828A]" />
              <span className="text-lg font-semibold text-[#84828A]">Settings</span>
            </a>
          </li>
          <li>
            <a
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-100 transition"
              href="/"
            >
              <ArrowRightOnRectangleIcon className="w-6 h-6 text-[#84828A]" />
              <span className="text-lg font-semibold text-[#84828A]">Logout</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
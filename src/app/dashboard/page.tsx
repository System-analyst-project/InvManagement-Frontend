import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";

export default function DashboardPage() {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            {/* Navbar */}
            <Navbar />

            {/* Main Content */}
            <div className="flex flex-1">
                {/* Sidebar */}
                <aside className="w-64 bg-white border-r hidden md:block">
                    <Sidebar />
                </aside>

                {/* Main Section */}
                <main className="flex-1 p-6">
                    <h1 className="text-2xl font-semibold text-gray-800 ml-10">Dashboard</h1>
                    <p className="text-gray-600 ml-10">Overview of your inventory, orders, and projects</p>
                    <div className="mt-6 flex flex-col gap-6">
                        
                    </div>
                </main>
            </div>
        </div>
    );
}

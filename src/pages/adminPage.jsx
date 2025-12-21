import { FaUsers, FaChartBar, FaCog, FaClipboardList, FaBoxOpen } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { Link, Routes, Route, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import AdminProductsPage from "./admin/products";
import AddProductForm from "./admin/addProduct";
import EditProductForm from "./admin/editProduct";
import { AdminOrdersPage } from "./admin/adminOrders";

export default function AdminPage() {
  const location = useLocation();
  const [activeLink, setActiveLink] = useState(location.pathname);

  useEffect(() => {
    setActiveLink(location.pathname);
  }, [location]);

  const isActive = (path) => activeLink === path;

  const navItems = [
    { path: "/admin", icon: FaChartBar, label: "Dashboard" },
    { path: "/admin/users", icon: FaUsers, label: "Users" },
    { path: "/admin/products", icon: FaClipboardList, label: "Products" },
    { path: "/admin/orders", icon: FaBoxOpen, label: "Orders" },
    { path: "/admin/reports", icon: FaClipboardList, label: "Reports" },
    { path: "/admin/settings", icon: FaCog, label: "Settings" },
  ];

  return (
    <div className="min-h-screen bg-white flex font-sans text-gray-900">
      {/* Sidebar */}
      <div className="w-64 bg-black text-white flex flex-col shadow-xl fixed h-full z-20">
        <div className="p-8 border-b border-gray-800">
          <h1 className="text-2xl font-serif tracking-widest text-white">ELIORE</h1>
          <p className="text-xs text-gray-500 tracking-widest mt-1 uppercase">Admin Portal</p>
        </div>
        
        <nav className="flex-1 py-6 overflow-y-auto">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center px-8 py-4 transition-all duration-300 group ${
                    isActive(item.path) 
                      ? "bg-white text-black border-l-4 border-gray-400" 
                      : "text-gray-400 hover:text-white hover:bg-gray-900"
                  }`}
                >
                  <item.icon className={`mr-4 text-lg ${isActive(item.path) ? "text-black" : "text-gray-500 group-hover:text-white"}`} />
                  <span className="tracking-wide text-sm font-medium">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        
        <div className="p-8 border-t border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-xs font-bold">
              AD
            </div>
            <div>
              <p className="text-sm font-medium text-white">Admin User</p>
              <Link to="/" className="text-xs text-gray-500 hover:text-white transition-colors">Back to Store</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-64 bg-gray-50 min-h-screen relative">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 h-20 flex items-center justify-between px-8 sticky top-0 z-10">
          <h2 className="text-xl font-serif text-black tracking-wide">
            {navItems.find(i => i.path === activeLink)?.label || "Dashboard"}
          </h2>
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:text-black transition-colors">
              <FaCog />
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="p-8">
          <Routes>
            <Route path="/" element={
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-8 shadow-sm border border-gray-100">
                  <h3 className="text-gray-500 text-sm uppercase tracking-wider mb-2">Total Sales</h3>
                  <p className="text-3xl font-serif">$12,450</p>
                </div>
                <div className="bg-white p-8 shadow-sm border border-gray-100">
                  <h3 className="text-gray-500 text-sm uppercase tracking-wider mb-2">Active Orders</h3>
                  <p className="text-3xl font-serif">24</p>
                </div>
                <div className="bg-white p-8 shadow-sm border border-gray-100">
                  <h3 className="text-gray-500 text-sm uppercase tracking-wider mb-2">Total Products</h3>
                  <p className="text-3xl font-serif">156</p>
                </div>
              </div>
            } />
            <Route path="/products" element={<AdminProductsPage />} />
            <Route path="/addProduct" element={<AddProductForm />} />
            <Route path="/editProduct/:id" element={<EditProductForm />} />
            <Route path="/orders" element={<AdminOrdersPage />} />
            {/* Add other routes as needed */}
          </Routes>
        </main>

        {/* Floating Action Button for Products */}
        {location.pathname === "/admin/products" && (
          <Link
            to="/admin/addProduct"
            className="fixed bottom-8 right-8 bg-black text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-transform duration-300 z-30"
          >
            <FaPlus className="text-xl" />
          </Link>
        )}
      </div>
    </div>
  );
}

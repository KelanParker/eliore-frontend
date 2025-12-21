import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaEye, FaSearch, FaFilter, FaTimes } from "react-icons/fa";

function OrderStatusBadge({ status }) {
  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return 'bg-yellow-50 text-yellow-700 border-yellow-100';
      case 'confirmed': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'processing': return 'bg-purple-50 text-purple-700 border-purple-100';
      case 'shipped': return 'bg-indigo-50 text-indigo-700 border-indigo-100';
      case 'delivered': return 'bg-green-50 text-green-700 border-green-100';
      case 'cancelled': return 'bg-red-50 text-red-700 border-red-100';
      case 'refunded': return 'bg-gray-50 text-gray-700 border-gray-100';
      default: return 'bg-gray-50 text-gray-700 border-gray-100';
    }
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusStyle(status)} uppercase tracking-wide`}>
      {status || 'Unknown'}
    </span>
  );
}

function OrdersTableSkeleton() {
  return (
    <>
      {[...Array(8)].map((_, index) => (
        <tr key={index} className="border-b border-gray-100 animate-pulse">
          <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-24"></div></td>
          <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-32"></div></td>
          <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-20"></div></td>
          <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-20"></div></td>
          <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-24"></div></td>
          <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-20"></div></td>
          <td className="px-6 py-4"><div className="h-8 w-8 bg-gray-100 rounded-full"></div></td>
        </tr>
      ))}
    </>
  );
}

function OrderDetailsModal({ order, isOpen, onClose, onStatusUpdate }) {
  const [newStatus, setNewStatus] = useState(order?.status || '');

  const statusOptions = [
    'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'
  ];

  const handleStatusUpdate = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      onStatusUpdate(order.orderNumber, newStatus);
      toast.success('Order status updated successfully!');
      onClose();
    } catch (err) {
      console.error('Failed to update order status:', err);
      toast.error('Failed to update order status');
    }
  };

  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
          <div>
            <h2 className="text-xl font-serif text-black">Order #{order.orderNumber}</h2>
            <p className="text-sm text-gray-500 mt-1">{new Date(order.date).toLocaleDateString()}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <FaTimes className="text-gray-500" />
          </button>
        </div>

        <div className="p-8 space-y-8">
          {/* Status Update */}
          <div className="bg-gray-50 p-6 border border-gray-100">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Update Status</label>
            <div className="flex gap-4">
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="flex-1 p-3 bg-white border border-gray-200 focus:border-black outline-none text-sm"
              >
                {statusOptions.map(status => (
                  <option key={status} value={status}>{status.charAt(0).toUpperCase() + status.slice(1)}</option>
                ))}
              </select>
              <button
                onClick={handleStatusUpdate}
                className="px-6 py-3 bg-black text-white text-sm font-medium hover:bg-gray-800 transition-colors"
              >
                Update
              </button>
            </div>
          </div>

          {/* Customer & Shipping Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-bold text-black uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">Customer Details</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p><span className="font-medium text-gray-900">Name:</span> {order.customerName}</p>
                <p><span className="font-medium text-gray-900">Email:</span> {order.email}</p>
                <p><span className="font-medium text-gray-900">Phone:</span> {order.phone || 'N/A'}</p>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold text-black uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">Shipping Address</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>{order.shippingAddress?.street || '123 Main St'}</p>
                <p>{order.shippingAddress?.city || 'New York'}, {order.shippingAddress?.state || 'NY'} {order.shippingAddress?.zip || '10001'}</p>
                <p>{order.shippingAddress?.country || 'USA'}</p>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div>
            <h3 className="text-sm font-bold text-black uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">Order Items</h3>
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Product</th>
                  <th className="px-4 py-3 font-medium text-center">Qty</th>
                  <th className="px-4 py-3 font-medium text-right">Price</th>
                  <th className="px-4 py-3 font-medium text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {order.items?.map((item, index) => (
                  <tr key={index}>
                    <td className="px-4 py-3 text-gray-900">{item.name}</td>
                    <td className="px-4 py-3 text-center text-gray-600">{item.quantity}</td>
                    <td className="px-4 py-3 text-right text-gray-600">${item.price.toFixed(2)}</td>
                    <td className="px-4 py-3 text-right text-gray-900 font-medium">${(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-50 font-medium">
                <tr>
                  <td colSpan="3" className="px-4 py-3 text-right text-gray-900">Total Amount:</td>
                  <td className="px-4 py-3 text-right text-black text-lg">${order.totalAmount.toFixed(2)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Mock data fetch
    const fetchOrders = async () => {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setOrders([
        {
          orderNumber: "ORD-2024-001",
          customerName: "Alice Johnson",
          email: "alice@example.com",
          date: "2024-03-15",
          status: "delivered",
          totalAmount: 125.50,
          items: [
            { name: "Revitalizing Serum", quantity: 1, price: 85.00 },
            { name: "Hydrating Mist", quantity: 1, price: 40.50 }
          ]
        },
        {
          orderNumber: "ORD-2024-002",
          customerName: "Bob Smith",
          email: "bob@example.com",
          date: "2024-03-16",
          status: "processing",
          totalAmount: 210.00,
          items: [
            { name: "Night Cream", quantity: 2, price: 105.00 }
          ]
        },
        {
          orderNumber: "ORD-2024-003",
          customerName: "Carol White",
          email: "carol@example.com",
          date: "2024-03-17",
          status: "pending",
          totalAmount: 45.00,
          items: [
            { name: "Lip Balm Set", quantity: 1, price: 45.00 }
          ]
        }
      ]);
      setLoading(false);
    };
    fetchOrders();
  }, []);

  const handleStatusUpdate = (orderId, newStatus) => {
    setOrders(prev => prev.map(order => 
      order.orderNumber === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const filteredOrders = orders.filter(order => 
    order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full">
      {/* Toolbar */}
      <div className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="relative w-full md:w-96">
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search orders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 focus:border-black focus:ring-0 transition-colors outline-none text-sm"
          />
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-3 bg-white border border-gray-200 text-gray-600 hover:border-black hover:text-black transition-colors flex items-center gap-2 text-sm font-medium">
            <FaFilter /> Filter Status
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Total</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <OrdersTableSkeleton />
              ) : filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.orderNumber} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-6 py-4 text-sm font-mono text-gray-600">{order.orderNumber}</td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{order.customerName}</p>
                        <p className="text-xs text-gray-500">{order.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{order.date}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">${order.totalAmount.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => {
                          setSelectedOrder(order);
                          setIsModalOpen(true);
                        }}
                        className="p-2 text-gray-400 hover:text-black transition-colors"
                      >
                        <FaEye />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                    No orders found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <OrderDetailsModal 
        order={selectedOrder} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onStatusUpdate={handleStatusUpdate}
      />
    </div>
  );
}

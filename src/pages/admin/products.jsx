import axios from "../../../utils/axiosInstance";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaRegTrashAlt, FaEdit, FaSearch, FaFilter } from "react-icons/fa";
import { Link } from "react-router-dom";

function ProductTableSkeleton() {
  return (
    <>
      {[...Array(5)].map((_, index) => (
        <tr key={index} className="border-b border-gray-100 animate-pulse">
          <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-16"></div></td>
          <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-32"></div></td>
          <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-20"></div></td>
          <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-20"></div></td>
          <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-16"></div></td>
          <td className="px-6 py-4"><div className="h-8 w-16 bg-gray-100 rounded"></div></td>
        </tr>
      ))}
    </>
  );
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/products`);
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      await axios.delete(`/api/products/${id}`);
      toast.success('Product deleted successfully');
      fetchProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
      toast.error('Failed to delete product');
    }
  };

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.productID.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full">
      {/* Toolbar */}
      <div className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="relative w-full md:w-96">
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 focus:border-black focus:ring-0 transition-colors outline-none text-sm"
          />
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-3 bg-white border border-gray-200 text-gray-600 hover:border-black hover:text-black transition-colors flex items-center gap-2 text-sm font-medium">
            <FaFilter /> Filter
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Stock</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <ProductTableSkeleton />
              ) : filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <tr key={product._id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-6 py-4 text-sm text-gray-500 font-mono">{product.productID}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-gray-100 overflow-hidden">
                          <img 
                            src={product.imageUrl?.[0] || "https://via.placeholder.com/40"} 
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <span className="text-sm font-medium text-gray-900">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{product.category || "Skin Care"}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">${product.price}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium ${
                        product.stock > 10 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                      }`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link 
                          to={`/admin/editProduct/${product._id}`}
                          className="p-2 text-gray-400 hover:text-black transition-colors"
                        >
                          <FaEdit />
                        </Link>
                        <button 
                          onClick={() => deleteProduct(product._id)}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <FaRegTrashAlt />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                    No products found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

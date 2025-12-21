import axios from "../../../utils/axiosInstance";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router-dom";
import mediaUpload from "../../../utils/mediaUpload";
import { FaCloudUploadAlt, FaArrowLeft, FaTimes } from "react-icons/fa";

export default function EditProductForm() {
  const [productID, setProductID] = useState("");
  const [name, setName] = useState("");
  const [alternativeNames, setAlternativeNames] = useState("");
  const [price, setPrice] = useState("");
  const [labeledPrice, setLabeledPrice] = useState("");
  const [description, setDescription] = useState("");
  const [stock, setStock] = useState("");
  const [images, setImages] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`/api/products/${id}`);
        const product = res.data;
        
        setProductID(product.productID || product.productId || product._id || "");
        setName(product.name || "");
        setAlternativeNames(product.altNames ? product.altNames.join(", ") : "");
        setPrice(product.price?.toString() || "");
        setLabeledPrice(product.labeledPrice?.toString() || "");
        setDescription(product.description || "");
        setStock(product.stock?.toString() || "");
        setExistingImages(product.imageUrl || []);
        
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch product", error);
        toast.error("Failed to load product data");
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(prev => [...prev, ...files]);
    
    const newPreviews = files.map(file => URL.createObjectURL(file));
    setPreviewUrls(prev => [...prev, ...newPreviews]);
  };

  const removeNewImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    setPreviewUrls(prev => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (index) => {
    setExistingImages(prev => prev.filter((_, i) => i !== index));
  };

  async function handleUpdateProduct(e) {
    e.preventDefault();
    
    if (!name || !price || !labeledPrice || !stock) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    let imageUrls = [...existingImages];

    if (images.length > 0) {
      try {
        toast.loading("Uploading new images...");
        const uploadPromises = images.map((img) => mediaUpload(img));
        const uploadedUrls = await Promise.all(uploadPromises);
        imageUrls = [...imageUrls, ...uploadedUrls];
        toast.dismiss();
      } catch (err) {
        toast.dismiss();
        toast.error("Image upload failed");
        console.error(err);
        setIsSubmitting(false);
        return;
      }
    }

    const productData = {
      productID,
      name,
      altNames: alternativeNames.split(",").map(name => name.trim()),
      category: "Skin Care",
      brand: "ELIORE",
      price: parseFloat(price),
      labeledPrice: parseFloat(labeledPrice),
      quantity: 10,
      stock: parseInt(stock, 10),
      isAvailable: true,
      rating: 5.0,
      description,
      imageUrl: imageUrls
    };

    try {
      await axios.put(`/api/products/${id}`, productData);
      toast.success("Product updated successfully!");
      navigate("/admin/products");
    } catch (error) {
      console.error("Failed to update product", error);
      toast.error("Failed to update product");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 flex items-center gap-4">
        <Link to="/admin/products" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <FaArrowLeft className="text-gray-600" />
        </Link>
        <h1 className="text-2xl font-serif text-black">Edit Product</h1>
      </div>

      <form onSubmit={handleUpdateProduct} className="bg-white p-8 shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column: Basic Info */}
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Product ID</label>
            <input
              type="text"
              value={productID}
              onChange={(e) => setProductID(e.target.value)}
              className="w-full p-3 bg-gray-50 border border-gray-200 focus:border-black focus:bg-white outline-none transition-colors text-sm"
              placeholder="e.g. EL-001"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Product Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 bg-gray-50 border border-gray-200 focus:border-black focus:bg-white outline-none transition-colors text-sm"
              placeholder="e.g. Revitalizing Serum"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Alternative Names (Comma separated)</label>
            <input
              type="text"
              value={alternativeNames}
              onChange={(e) => setAlternativeNames(e.target.value)}
              className="w-full p-3 bg-gray-50 border border-gray-200 focus:border-black focus:bg-white outline-none transition-colors text-sm"
              placeholder="e.g. Serum, Face Oil"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Price ($)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full p-3 bg-gray-50 border border-gray-200 focus:border-black focus:bg-white outline-none transition-colors text-sm"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Compare Price ($)</label>
              <input
                type="number"
                value={labeledPrice}
                onChange={(e) => setLabeledPrice(e.target.value)}
                className="w-full p-3 bg-gray-50 border border-gray-200 focus:border-black focus:bg-white outline-none transition-colors text-sm"
                placeholder="0.00"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Stock Quantity</label>
            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full p-3 bg-gray-50 border border-gray-200 focus:border-black focus:bg-white outline-none transition-colors text-sm"
              placeholder="0"
            />
          </div>
        </div>

        {/* Right Column: Description & Images */}
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="6"
              className="w-full p-3 bg-gray-50 border border-gray-200 focus:border-black focus:bg-white outline-none transition-colors text-sm resize-none"
              placeholder="Product description..."
            ></textarea>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Product Images</label>
            <div className="border-2 border-dashed border-gray-300 p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer relative">
              <input
                type="file"
                multiple
                onChange={handleImageChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                accept="image/*"
              />
              <FaCloudUploadAlt className="text-4xl text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-500">Click or drag to add more images</p>
            </div>
            
            {/* Existing Images */}
            {existingImages.length > 0 && (
              <div className="mt-4">
                <p className="text-xs text-gray-400 mb-2">Existing Images:</p>
                <div className="grid grid-cols-4 gap-2">
                  {existingImages.map((url, index) => (
                    <div key={`existing-${index}`} className="relative group aspect-square bg-gray-100">
                      <img src={url} alt="Existing" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeExistingImage(index)}
                        className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <FaTimes size={10} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* New Images Preview */}
            {previewUrls.length > 0 && (
              <div className="mt-4">
                <p className="text-xs text-gray-400 mb-2">New Images:</p>
                <div className="grid grid-cols-4 gap-2">
                  {previewUrls.map((url, index) => (
                    <div key={`new-${index}`} className="relative group aspect-square bg-gray-100">
                      <img src={url} alt="Preview" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeNewImage(index)}
                        className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <FaTimes size={10} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2 pt-6 border-t border-gray-100 flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-black text-white px-8 py-3 text-sm font-medium tracking-wide hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "UPDATING..." : "UPDATE PRODUCT"}
          </button>
        </div>
      </form>
    </div>
  );
}

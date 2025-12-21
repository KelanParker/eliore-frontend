import { useState } from 'react';
import { uploadMultipleImages } from '../../../utils/supabaseStorage';
import toast from 'react-hot-toast';
import { FaUpload, FaCopy, FaTrash, FaEye } from 'react-icons/fa';

export default function ImageUploadManager() {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [selectedFolder, setSelectedFolder] = useState('products');

  const folders = [
    { value: 'hero', label: 'Hero Section Images' },
    { value: 'products', label: 'Product Images' },
    { value: 'categories', label: 'Category Icons' },
    { value: 'team', label: 'Team Photos' },
    { value: 'values', label: 'Company Values' },
    { value: 'branding', label: 'Branding Assets' },
  ];

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles(files);
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) {
      toast.error('Please select files to upload');
      return;
    }

    setUploading(true);
    try {
      const uploadedUrls = await uploadMultipleImages(selectedFiles, selectedFolder);
      
      const newImages = selectedFiles.map((file, index) => ({
        name: file.name,
        url: uploadedUrls[index],
        folder: selectedFolder,
        size: file.size,
        type: file.type
      }));

      setUploadedImages(prev => [...prev, ...newImages]);
      setSelectedFiles([]);
      toast.success(`Successfully uploaded ${uploadedUrls.length} image(s)`);
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload images');
    } finally {
      setUploading(false);
    }
  };

  const copyToClipboard = (url) => {
    navigator.clipboard.writeText(url);
    toast.success('URL copied to clipboard!');
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-8 bg-white border border-gray-100 shadow-sm">
      <h2 className="text-2xl font-serif text-black mb-8">Image Upload Manager</h2>
      
      {/* Folder Selection */}
      <div className="mb-8">
        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
          Select Category
        </label>
        <select
          value={selectedFolder}
          onChange={(e) => setSelectedFolder(e.target.value)}
          className="w-full p-3 bg-gray-50 border border-gray-200 focus:border-black outline-none text-sm transition-colors"
        >
          {folders.map(folder => (
            <option key={folder.value} value={folder.value}>
              {folder.label}
            </option>
          ))}
        </select>
      </div>

      {/* File Upload Section */}
      <div className="mb-8">
        <div className="border-2 border-dashed border-gray-300 p-12 text-center hover:bg-gray-50 transition-colors relative">
          <input
            type="file"
            multiple
            onChange={handleFileSelect}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            accept="image/*"
          />
          <FaUpload className="text-4xl text-gray-400 mx-auto mb-4" />
          <p className="text-sm font-medium text-gray-900">Click to upload or drag and drop</p>
          <p className="text-xs text-gray-500 mt-1">SVG, PNG, JPG or GIF (max. 5MB)</p>
        </div>
        
        {selectedFiles.length > 0 && (
          <div className="mt-4 flex justify-between items-center bg-gray-50 p-4 border border-gray-100">
            <span className="text-sm text-gray-600">{selectedFiles.length} files selected</span>
            <button
              onClick={handleUpload}
              disabled={uploading}
              className="bg-black text-white px-6 py-2 text-sm font-medium hover:bg-gray-800 transition-colors disabled:opacity-50"
            >
              {uploading ? 'Uploading...' : 'Start Upload'}
            </button>
          </div>
        )}
      </div>

      {/* Uploaded Images List */}
      {uploadedImages.length > 0 && (
        <div>
          <h3 className="text-sm font-bold text-black uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">
            Recently Uploaded
          </h3>
          <div className="space-y-2">
            {uploadedImages.map((img, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 border border-gray-100 group hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-200 overflow-hidden">
                    <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 truncate max-w-[200px]">{img.name}</p>
                    <p className="text-xs text-gray-500">{img.folder}</p>
                  </div>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => copyToClipboard(img.url)}
                    className="p-2 text-gray-500 hover:text-black transition-colors"
                    title="Copy URL"
                  >
                    <FaCopy />
                  </button>
                  <button 
                    onClick={() => window.open(img.url, '_blank')}
                    className="p-2 text-gray-500 hover:text-black transition-colors"
                    title="View"
                  >
                    <FaEye />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser } from '../../utils/auth';
import { uploadImage, supabase } from '../../../utils/supabaseStorage';
import { BsImage, BsUpload, BsTrash, BsEye, BsCopy, BsGrid, BsList, BsFolder } from 'react-icons/bs';
import { FaSave, FaEdit, FaTimes, FaCheck, FaPlus } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function DeveloperPanel() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('images');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCategory, setSelectedCategory] = useState('hero');
  const [isUploading, setIsUploading] = useState(false);
  const [bucketContents, setBucketContents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = getCurrentUser();
    // Allow owner or developer
    if (!currentUser || (currentUser.role !== 'developer' && currentUser.role !== 'owner')) {
      navigate('/');
      return;
    }
    setUser(currentUser);
    loadBucketContents();
  }, [navigate]);

  const loadBucketContents = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.storage.from('site-images').list('', {
        limit: 100,
        offset: 0
      });
      
      if (error) {
        console.error('Error loading bucket contents:', error);
        toast.error("Failed to load images");
      } else {
        setBucketContents(data || []);
      }
    } catch (error) {
      console.error('Error loading bucket contents:', error);
    }
    setIsLoading(false);
  };

  const categories = [
    { id: 'hero', name: 'Hero Images', description: 'Homepage hero slider images' },
    { id: 'products', name: 'Products', description: 'Product showcase images' },
    { id: 'categories', name: 'Categories', description: 'Product category icons' },
    { id: 'branding', name: 'Branding', description: 'Logos and brand assets' },
  ];

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setIsUploading(true);
    const toastId = toast.loading(`Uploading ${files.length} files...`);
    
    try {
      for (const file of files) {
        await uploadImage(file, selectedCategory);
      }
      toast.success("Upload complete!", { id: toastId });
      loadBucketContents();
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Upload failed", { id: toastId });
    } finally {
      setIsUploading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("URL copied to clipboard");
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Header */}
      <header className="bg-black text-white px-8 py-6 shadow-md">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div>
            <h1 className="text-2xl font-serif tracking-widest">ELIORE</h1>
            <p className="text-xs text-gray-400 tracking-widest mt-1 uppercase">Developer Console</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium">{user?.name || 'Developer'}</p>
              <p className="text-xs text-gray-500">{user?.role}</p>
            </div>
            <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-xs font-bold">
              DEV
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-64 space-y-2">
            <button
              onClick={() => setActiveTab('images')}
              className={`w-full text-left px-6 py-4 flex items-center gap-3 transition-colors ${
                activeTab === 'images' ? 'bg-white shadow-sm border-l-4 border-black' : 'hover:bg-white hover:shadow-sm text-gray-500'
              }`}
            >
              <BsImage /> Media Library
            </button>
            <button
              onClick={() => setActiveTab('logs')}
              className={`w-full text-left px-6 py-4 flex items-center gap-3 transition-colors ${
                activeTab === 'logs' ? 'bg-white shadow-sm border-l-4 border-black' : 'hover:bg-white hover:shadow-sm text-gray-500'
              }`}
            >
              <BsList /> System Logs
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 bg-white shadow-sm border border-gray-100 min-h-[600px] p-8">
            {activeTab === 'images' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-gray-100 pb-6">
                  <h2 className="text-xl font-serif">Media Library</h2>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded ${viewMode === 'grid' ? 'bg-gray-100 text-black' : 'text-gray-400'}`}
                    >
                      <BsGrid />
                    </button>
                    <button 
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded ${viewMode === 'list' ? 'bg-gray-100 text-black' : 'text-gray-400'}`}
                    >
                      <BsList />
                    </button>
                  </div>
                </div>

                {/* Categories & Upload */}
                <div className="flex flex-wrap gap-4 items-center justify-between bg-gray-50 p-4 rounded-lg">
                  <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                    {categories.map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-4 py-2 text-sm font-medium rounded-full transition-colors whitespace-nowrap ${
                          selectedCategory === cat.id 
                            ? 'bg-black text-white' 
                            : 'bg-white text-gray-600 border border-gray-200 hover:border-black'
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                  
                  <label className="cursor-pointer bg-black text-white px-6 py-2 text-sm font-medium hover:bg-gray-800 transition-colors flex items-center gap-2 rounded-full">
                    <BsUpload />
                    <span>Upload</span>
                    <input 
                      type="file" 
                      multiple 
                      className="hidden" 
                      onChange={handleFileUpload}
                      disabled={isUploading}
                    />
                  </label>
                </div>

                {/* Image Grid */}
                {isLoading ? (
                  <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
                  </div>
                ) : (
                  <div className={viewMode === 'grid' ? "grid grid-cols-2 md:grid-cols-4 gap-6" : "space-y-2"}>
                    {bucketContents.length > 0 ? (
                      bucketContents.map((file, index) => {
                        const publicUrl = supabase.storage.from('site-images').getPublicUrl(file.name).data.publicUrl;
                        
                        if (viewMode === 'grid') {
                          return (
                            <div key={index} className="group relative bg-gray-50 aspect-square border border-gray-100 overflow-hidden">
                              <img 
                                src={publicUrl} 
                                alt={file.name} 
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3">
                                <p className="text-white text-xs px-2 text-center truncate w-full">{file.name}</p>
                                <div className="flex gap-2">
                                  <button 
                                    onClick={() => window.open(publicUrl, '_blank')}
                                    className="p-2 bg-white text-black rounded-full hover:bg-gray-200"
                                    title="View"
                                  >
                                    <BsEye />
                                  </button>
                                  <button 
                                    onClick={() => copyToClipboard(publicUrl)}
                                    className="p-2 bg-white text-black rounded-full hover:bg-gray-200"
                                    title="Copy URL"
                                  >
                                    <BsCopy />
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        } else {
                          return (
                            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 border border-gray-100 hover:bg-gray-100 transition-colors">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gray-200 overflow-hidden">
                                  <img src={publicUrl} alt={file.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-gray-900">{file.name}</p>
                                  <p className="text-xs text-gray-500">{(file.metadata?.size / 1024).toFixed(1)} KB</p>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <button onClick={() => copyToClipboard(publicUrl)} className="p-2 text-gray-500 hover:text-black">
                                  <BsCopy />
                                </button>
                                <button onClick={() => window.open(publicUrl, '_blank')} className="p-2 text-gray-500 hover:text-black">
                                  <BsEye />
                                </button>
                              </div>
                            </div>
                          );
                        }
                      })
                    ) : (
                      <div className="col-span-full text-center py-20 text-gray-400">
                        <BsFolder className="text-4xl mx-auto mb-4 opacity-20" />
                        <p>No images found in this bucket.</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'logs' && (
              <div className="text-center py-20 text-gray-400">
                <p>System logs are not available in this demo.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

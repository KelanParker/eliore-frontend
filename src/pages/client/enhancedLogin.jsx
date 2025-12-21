import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { authenticateUser, mockUsers, setCurrentUser } from '../../utils/auth';
import { BsEye, BsEyeSlash, BsArrowRight } from 'react-icons/bs';
import toast from 'react-hot-toast';

export default function EnhancedLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showAccountSwitcher, setShowAccountSwitcher] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  useEffect(() => {
    if (searchParams.get('switch') === 'true') {
      setShowAccountSwitcher(true);
    }
  }, [searchParams]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate network delay for effect
    setTimeout(() => {
        const result = authenticateUser(formData.email, formData.password);
        
        if (result.success) {
          toast.success(`Welcome back, ${result.user.name}`);
          navigate('/');
        } else {
          toast.error(result.error);
        }
        setIsLoading(false);
    }, 800);
  };

  const handleQuickLogin = (user) => {
    setCurrentUser(user);
    toast.success(`Switched to ${user.role} account`);
    navigate('/');
  };

  if (showAccountSwitcher) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl w-full space-y-8">
          <div className="text-center">
            <h2 className="font-serif text-3xl text-black mb-2">Select Account Role</h2>
            <p className="text-gray-500">Choose a role to explore the platform</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockUsers.map((user) => (
              <button
                key={user.id}
                onClick={() => handleQuickLogin(user)}
                className="group p-6 border border-gray-200 hover:border-black transition-all duration-300 text-left"
              >
                <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 group-hover:text-black">
                  {user.role}
                </div>
                <div className="font-serif text-xl mb-2">{user.name}</div>
                <div className="text-sm text-gray-500 mb-4">{user.email}</div>
                <div className="text-xs text-gray-400 group-hover:text-black flex items-center gap-2">
                  Access Account <BsArrowRight />
                </div>
              </button>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <button 
                onClick={() => setShowAccountSwitcher(false)}
                className="text-sm text-gray-500 hover:text-black underline"
            >
                Back to standard login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">
      {/* Image Section */}
      <div className="hidden md:block w-1/2 bg-gray-100 relative overflow-hidden">
        <img 
            src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=1974&auto=format&fit=crop" 
            alt="Eliore Beauty" 
            className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute bottom-12 left-12 text-white">
            <h2 className="font-serif text-4xl mb-4">Natural Elegance</h2>
            <p className="text-lg font-light max-w-md">Discover the purity of nature combined with modern skincare science.</p>
        </div>
      </div>

      {/* Form Section */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center md:text-left">
            <h2 className="font-serif text-3xl md:text-4xl text-black mb-2">Welcome Back</h2>
            <p className="text-gray-500">Please enter your details to sign in.</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Email Address</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors bg-transparent"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                />
            </div>

            <div className="space-y-2 relative">
                <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Password</label>
                <div className="relative">
                    <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        required
                        className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors bg-transparent pr-10"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={handleInputChange}
                    />
                    <button
                        type="button"
                        className="absolute right-0 top-2 text-gray-400 hover:text-black"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? <BsEyeSlash /> : <BsEye />}
                    </button>
                </div>
            </div>

            <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="accent-black" />
                    <span className="text-gray-500">Remember me</span>
                </label>
                <a href="#" className="text-gray-500 hover:text-black underline">Forgot password?</a>
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-black text-white py-4 uppercase text-sm font-bold tracking-widest hover:bg-gray-800 transition-colors disabled:bg-gray-400"
            >
                {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="text-center text-sm text-gray-500">
            Don't have an account?{' '}
            <Link to="/register" className="text-black font-bold hover:underline">
              Create Account
            </Link>
          </div>
          
          <div className="text-center pt-8">
             <button 
                onClick={() => setShowAccountSwitcher(true)}
                className="text-xs text-gray-400 hover:text-black transition-colors"
             >
                View Demo Accounts
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}

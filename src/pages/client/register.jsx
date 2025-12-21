import { useState } from "react";
import axios from "../../../utils/axiosInstance"
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { BsEye, BsEyeSlash } from 'react-icons/bs';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    role: "user",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match.");
      setIsLoading(false);
      return;
    }

    const { firstName, lastName, email, password, phone, role } = formData;
    const userData = { firstName, lastName, email, password, phone, role };

    try {
      await axios.post(
        import.meta.env.VITE_BACKEND_URL + "/api/users/",
        userData
      );

      toast.success("Registration successful! Please sign in.");
      navigate("/login");
    } catch (error) {
      console.error("Registration failed:", error);
      const errorMsg =
        error?.response?.data?.message || "Registration failed. Please try again.";
      toast.error(errorMsg);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">
      {/* Image Section */}
      <div className="hidden md:block w-1/2 bg-gray-100 relative overflow-hidden order-2">
        <img 
            src="https://images.unsplash.com/photo-1596462502278-27bfdd403348?q=80&w=1974&auto=format&fit=crop" 
            alt="Eliore Beauty Products" 
            className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute bottom-12 left-12 text-white">
            <h2 className="font-serif text-4xl mb-4">Join the Community</h2>
            <p className="text-lg font-light max-w-md">Unlock exclusive offers, early access to new products, and personalized beauty advice.</p>
        </div>
      </div>

      {/* Form Section */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 order-1">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center md:text-left">
            <h2 className="font-serif text-3xl md:text-4xl text-black mb-2">Create Account</h2>
            <p className="text-gray-500">Enter your details to register.</p>
          </div>

          <form className="space-y-6" onSubmit={handleRegister}>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-gray-500">First Name</label>
                    <input
                        name="firstName"
                        type="text"
                        required
                        className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors bg-transparent"
                        value={formData.firstName}
                        onChange={handleChange}
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Last Name</label>
                    <input
                        name="lastName"
                        type="text"
                        required
                        className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors bg-transparent"
                        value={formData.lastName}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Email Address</label>
                <input
                    name="email"
                    type="email"
                    required
                    className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors bg-transparent"
                    value={formData.email}
                    onChange={handleChange}
                />
            </div>

            <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Phone Number</label>
                <input
                    name="phone"
                    type="tel"
                    required
                    className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors bg-transparent"
                    value={formData.phone}
                    onChange={handleChange}
                />
            </div>

            <div className="space-y-2 relative">
                <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Password</label>
                <div className="relative">
                    <input
                        name="password"
                        type={showPassword ? "text" : "password"}
                        required
                        className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors bg-transparent pr-10"
                        value={formData.password}
                        onChange={handleChange}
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

            <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Confirm Password</label>
                <input
                    name="confirmPassword"
                    type="password"
                    required
                    className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors bg-transparent"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                />
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-black text-white py-4 uppercase text-sm font-bold tracking-widest hover:bg-gray-800 transition-colors disabled:bg-gray-400"
            >
                {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="text-center text-sm text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="text-black font-bold hover:underline">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

// Logo import kiya aapke assets folder se
import logoImg from "../assets/Logoo.png"; 

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password.trim()) {
      return toast.error("Please fill all fields");
    }

    try {
      setLoading(true);
      const { data } = await loginUser(formData);

      if (!data.success) {
        return toast.error(data.message);
      }

    login(data.user, data.token);
    toast.success("Login Successful");
    navigate("/home");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
    const { data } = await loginUser(formData);

    console.log(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1A1A1A] px-4 md:px-12 font-sans select-none">
      <div className="w-full max-w-[420px] md:max-w-[850px] bg-white px-6 py-12 md:p-14 rounded-sm shadow-2xl flex flex-col md:flex-row items-center md:items-stretch gap-10 md:gap-16 min-h-[700px] md:min-h-[520px]">
        
        {/* Left Section (Branding & Tabs) */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start justify-center">
          {/* Aapka Assets waala Logo */}
          <div className="mb-6 md:mb-8">
            <img 
              src={logoImg} 
              alt="Logo" 
              className="w-[74px] h-[42px] object-contain"
              onError={(e) => {
                // Fallback agar import path me koi issue ho
                e.target.src = "/src/assets/Logoo.png"; 
              }}
            />
          </div>

          <h1 className="text-[22px] md:text-[26px] font-bold text-center md:text-left text-[#111111] leading-tight max-w-[210px] md:max-w-[300px] tracking-wide">
            Creative Upaay Hiring Assignment
          </h1>

          <div className="w-full max-w-[360px] flex bg-[#EAEAEA] p-[3px] rounded-lg mt-8 md:mt-12">
            <button type="button" className="w-1/2 py-2 text-center text-sm font-semibold bg-white text-[#111111] rounded-md shadow-sm">
              Login
            </button>
            <Link to="/signup" className="w-1/2 py-2 text-center text-sm font-medium text-gray-500 hover:text-black transition flex items-center justify-center">
              Sign Up
            </Link>
          </div>
        </div>

        {/* Right Section (Form) */}
        <form onSubmit={handleSubmit} className="w-full md:w-1/2 flex flex-col justify-between border-t md:border-t-0 md:border-l border-gray-100 pt-8 md:pt-0 md:pl-12">
          <div className="space-y-6 md:space-y-8 mt-4 md:mt-8">
            <div className="w-full">
              <input
                type="email"
                name="email"
                placeholder="Email ID"
                value={formData.email}
                onChange={handleChange}
                className="w-full border-b border-gray-300 pb-2 text-[15px] text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#4A47E5] bg-transparent transition-all"
              />
            </div>

            <div className="w-full">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full border-b border-gray-300 pb-2 text-[15px] text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#4A47E5] bg-transparent transition-all"
              />
            </div>
          </div>

          <div className="mt-12 md:mt-auto">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#4F46E5] hover:bg-[#4338CA] text-white py-3 rounded-lg font-medium text-sm tracking-wide transition-colors disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </div>
        </form>

      </div>
      
    </div>
  );
};



export default Login;
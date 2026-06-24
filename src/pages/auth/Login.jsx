import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";
import { FaEye, FaEyeSlash, FaRocket } from "react-icons/fa";

const Login = () => {
  const { login, loading } = useContext(AuthContext);
  const { theme } = useTheme();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please fill all fields");
      return;
    }

    const success = await login(formData);
    if (success) {
      navigate("/dashboard");
    } else {
      setError("Invalid email or password. Please try again.");
    }
  };

  const isDark = theme === "dark";

  return (
    <div className={`min-h-screen flex items-center justify-center px-6 transition-colors ${isDark ? "bg-gray-950" : "bg-gradient-to-br from-blue-50 via-white to-purple-50"}`}>

      <div className="absolute w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-40 pointer-events-none"></div>

      <div className={`relative backdrop-blur-xl shadow-2xl rounded-3xl p-10 w-full max-w-md border transition-colors ${isDark ? "bg-gray-900/90 border-gray-700" : "bg-white/80 border-white"}`}>

        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center text-3xl shadow-lg">
            <FaRocket />
          </div>
        </div>

        <h1 className={`text-3xl font-extrabold text-center mt-6 ${isDark ? "text-white" : "text-gray-900"}`}>
          Welcome Back
        </h1>

        <p className={`text-center mt-2 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
          Login to your StartupHub account
        </p>

        {error && (
          <p className="mt-5 text-red-500 text-sm text-center font-medium">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-5 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${isDark ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400" : "bg-white border-gray-200 text-gray-900"}`}
          />

          <div className="relative">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full px-5 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${isDark ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400" : "bg-white border-gray-200 text-gray-900"}`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={`absolute right-5 top-4 ${isDark ? "text-gray-400 hover:text-gray-200" : "text-gray-500 hover:text-gray-700"}`}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-lg hover:scale-105 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className={`text-center mt-6 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
          Don't have account?
          <Link to="/register" className="text-blue-500 font-semibold ml-2 hover:underline">
            Register
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;
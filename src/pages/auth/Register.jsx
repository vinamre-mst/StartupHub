import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";
import { FaEye, FaEyeSlash, FaRocket } from "react-icons/fa";

const Register = () => {
  const { register, loading } = useContext(AuthContext);
  const { theme } = useTheme();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validatePassword = (password) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.name || !formData.email || !formData.password || !formData.role) {
      setError("Please fill all fields");
      return;
    }

    if (!formData.email.includes("@")) {
      setError("Enter a valid email address");
      return;
    }

    if (!validatePassword(formData.password)) {
      setError("Password must contain 8+ characters, uppercase, lowercase, number and special character");
      return;
    }

    const success = await register(formData);
    if (success) {
      navigate("/dashboard");
    } else {
      setError("Registration failed. This email may already be in use.");
    }
  };

  const isDark = theme === "dark";
  const inputClass = `w-full px-5 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${isDark ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400" : "bg-white border-gray-200 text-gray-900"}`;

  return (
    <div className={`min-h-screen flex items-center justify-center px-6 transition-colors ${isDark ? "bg-gray-950" : "bg-gradient-to-br from-blue-50 via-white to-purple-50"}`}>

      <div className={`relative backdrop-blur-xl shadow-2xl rounded-3xl p-10 w-full max-w-md border transition-colors ${isDark ? "bg-gray-900/90 border-gray-700" : "bg-white/80 border-white"}`}>

        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center text-3xl shadow-lg">
            <FaRocket />
          </div>
        </div>

        <h1 className={`text-3xl font-extrabold text-center mt-6 ${isDark ? "text-white" : "text-gray-900"}`}>
          Create Account
        </h1>

        <p className={`text-center mt-2 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
          Join StartupHub community
        </p>

        {error && (
          <p className="mt-5 text-red-500 text-sm text-center font-medium">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">

          <input name="name" type="text" placeholder="Full Name" value={formData.name} onChange={handleChange} className={inputClass} />

          <input name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange} className={inputClass} />

          <div className="relative">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className={inputClass}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={`absolute right-5 top-4 ${isDark ? "text-gray-400 hover:text-gray-200" : "text-gray-500 hover:text-gray-700"}`}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <p className={`text-xs ${isDark ? "text-gray-500" : "text-gray-500"}`}>
            Password needs 8+ chars with uppercase, lowercase, number and special character.
          </p>

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Choose your role</option>
            <option value="Founder">Founder</option>
            <option value="Developer">Developer</option>
            <option value="Designer">Designer</option>
            <option value="Investor">Investor</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-lg hover:scale-105 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>

        </form>

        <p className={`text-center mt-6 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
          Already have account?
          <Link to="/login" className="text-blue-500 font-semibold ml-2 hover:underline">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Register;
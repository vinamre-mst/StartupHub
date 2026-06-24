import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext.jsx";

const DashboardCard = ({ title, text, link }) => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      onClick={() => navigate(link)}
      className={`group rounded-2xl shadow-md p-7 border hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer ${isDark ? "bg-gray-900 border-gray-700" : "bg-white border-gray-100"}`}
    >
      <h3 className={`text-xl font-bold group-hover:text-blue-500 transition ${isDark ? "text-white" : "text-gray-900"}`}>
        {title}
      </h3>
      <p className={`mt-3 leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
        {text}
      </p>
      <button className="mt-6 flex items-center gap-3 text-blue-500 font-semibold group-hover:gap-5 transition-all">
        Explore
        <FaArrowRight />
      </button>
    </div>
  );
};

export default DashboardCard;
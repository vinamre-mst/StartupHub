import { useTheme } from "../../context/ThemeContext.jsx";

const StatsCard = ({ title, value }) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className={`rounded-2xl shadow-md p-6 border hover:shadow-xl hover:-translate-y-2 transition-all duration-300 ${isDark ? "bg-gray-900 border-gray-700" : "bg-white border-gray-100"}`}>
      <h3 className={`text-sm font-semibold uppercase tracking-wide ${isDark ? "text-gray-400" : "text-gray-500"}`}>
        {title}
      </h3>
      <p className="text-5xl font-bold mt-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        {value}
      </p>
      <div className="mt-5 h-1 w-16 rounded-full bg-blue-600"></div>
    </div>
  );
};

export default StatsCard;
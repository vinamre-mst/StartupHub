import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";
import StatsCard from "../../components/dashboard/StatsCard.jsx";
import DashboardCard from "../../components/dashboard/DashboardCard.jsx";
import { FaRocket, FaUsers, FaUserCircle } from "react-icons/fa";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [startupCount, setStartupCount] = useState(0);
  const [applicationCount, setApplicationCount] = useState(0);

  useEffect(() => {
    const startups = JSON.parse(localStorage.getItem("startups")) || [];
    const applications = JSON.parse(localStorage.getItem("applications")) || [];

    const myStartups = startups.filter((s) => s.founderEmail === user?.email);
    const myApplications = applications.filter((a) => a.name === user?.name);

    setStartupCount(myStartups.length);
    setApplicationCount(myApplications.length);
  }, [user]);

  return (
    <div className={`min-h-screen p-8 fade-in transition-colors ${isDark ? "bg-gray-950" : "bg-gray-100"}`}>
      <div className="max-w-7xl mx-auto">

        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white shadow-xl">
          <div className="flex items-center gap-5">
            <div className="bg-white/20 p-4 rounded-full">
              <FaUserCircle className="text-5xl" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Welcome {user?.name || "User"} 👋</h1>
              <p className="mt-3 text-blue-100">Manage your startup journey and connect with creators.</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          <StatsCard title="My Startups" value={startupCount} />
          <StatsCard title="My Applications" value={applicationCount} />
          <StatsCard title="Profile Status" value="80%" />
        </div>

        {/* Quick Actions */}
        <div className="mt-14">
          <h2 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Quick Actions 🚀</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mt-8">
            <DashboardCard title="Create Startup" text="Launch your idea and find teammates." link="/create-startup" />
            <DashboardCard title="Explore Startups" text="Find projects and collaborate." link="/startups" />
            <DashboardCard title="My Applications" text="Track your applications." link="/applications" />
            <DashboardCard title="My Startups" text="Manage startups you created." link="/my-startups" />
            <DashboardCard title="Manage Applications" text="Review applicants joining your startup." link="/manage-applications" />
          </div>
        </div>

        {/* Startup Journey */}
        <div className={`mt-14 rounded-3xl shadow-md p-8 border transition-colors ${isDark ? "bg-gray-900 border-gray-700" : "bg-white border-gray-100"}`}>
          <h2 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Startup Journey</h2>
          <div className="mt-8 space-y-6">
            <div className="flex items-center gap-5">
              <div className={`p-4 rounded-full ${isDark ? "bg-blue-900/50 text-blue-400" : "bg-blue-100 text-blue-600"}`}>
                <FaRocket />
              </div>
              <div>
                <h3 className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Create your startup</h3>
                <p className={isDark ? "text-gray-400" : "text-gray-500"}>Turn your idea into a project.</p>
              </div>
            </div>
            <div className="flex items-center gap-5">
              <div className={`p-4 rounded-full ${isDark ? "bg-purple-900/50 text-purple-400" : "bg-purple-100 text-purple-600"}`}>
                <FaUsers />
              </div>
              <div>
                <h3 className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Find your team</h3>
                <p className={isDark ? "text-gray-400" : "text-gray-500"}>Connect with developers and creators.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
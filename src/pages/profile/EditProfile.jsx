import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";
import { getProfile, updateProfile } from "../../services/profileService.js";

const EditProfile = () => {
  const { user, token } = useContext(AuthContext);
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: user?.name || "",
    bio: "",
    skills: "",
    experience: "",
    github: "",
    linkedin: "",
    portfolio: "",
  });
  const [isUpdate, setIsUpdate] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      if (!token) return;
      try {
        const data = await getProfile(token);
        const profile = data.profile;
        if (profile) {
          setIsUpdate(true);
          setFormData({
            name: profile.name || user?.name || "",
            bio: profile.bio || "",
            skills: (profile.skills || []).join(", "),
            experience: profile.experience || "",
            github: profile.github || "",
            linkedin: profile.linkedin || "",
            portfolio: profile.portfolio || "",
          });
        }
      } catch (err) {
        // 404 indicates profile does not exist yet
        setIsUpdate(false);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [token, user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await updateProfile(
        {
          ...formData,
          skills: formData.skills.split(",").map((s) => s.trim()).filter(Boolean),
        },
        token
      );
      navigate("/profile");
    } catch (err) {
      setError("Failed to save profile. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const isDark = theme === "dark";
  const inputClass = `w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
    isDark
      ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
      : "bg-white border-gray-200 text-gray-900 placeholder-gray-400"
  }`;
  
  const labelClass = `block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`;

  if (loading) {
    return (
      <div className={`min-h-screen flex justify-center items-center ${isDark ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"}`}>
        <p className="text-lg font-medium animate-pulse">Loading profile data...</p>
      </div>
    );
  }

  return (
    <div className={`min-h-screen py-10 px-4 sm:px-6 lg:px-8 transition-colors ${isDark ? "bg-gray-950" : "bg-gray-50"}`}>
      <div className={`max-w-3xl mx-auto rounded-2xl shadow-xl overflow-hidden border ${isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100"}`}>
        
        <div className={`px-6 py-8 sm:p-10 border-b ${isDark ? "border-gray-800" : "border-gray-100"}`}>
          <h1 className={`text-3xl font-extrabold ${isDark ? "text-white" : "text-gray-900"}`}>
            {isUpdate ? "Edit Profile" : "Create Profile"}
          </h1>
          <p className={`mt-2 text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
            {isUpdate ? "Update your personal details and professional links." : "Fill out your details to get started."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-8 sm:p-10">
          {error && (
            <div className={`mb-6 p-4 rounded-lg text-sm border ${isDark ? "bg-red-900/30 border-red-800 text-red-300" : "bg-red-50 border-red-200 text-red-600"}`}>
              {error}
            </div>
          )}

          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="name">Full Name</label>
                <input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Jane Doe" className={inputClass} />
              </div>
              <div>
                <label className={labelClass} htmlFor="skills">Skills</label>
                <input id="skills" name="skills" value={formData.skills} onChange={handleChange} placeholder="e.g. React, Node.js, UI/UX" className={inputClass} />
              </div>
            </div>

            <div>
              <label className={labelClass} htmlFor="bio">Bio</label>
              <textarea id="bio" name="bio" value={formData.bio} onChange={handleChange} placeholder="Tell us a little about yourself, your background, and your goals..." rows="4" className={`${inputClass} resize-y`} />
            </div>

            <div>
              <label className={labelClass} htmlFor="experience">Experience</label>
              <input id="experience" name="experience" value={formData.experience} onChange={handleChange} placeholder="e.g. Senior Developer at TechCorp" className={inputClass} />
            </div>

            <div className="pt-6 pb-2">
              <h3 className={`text-lg font-semibold ${isDark ? "text-gray-200" : "text-gray-800"}`}>Social Links</h3>
              <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>Add links to your professional profiles.</p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className={labelClass} htmlFor="github">GitHub URL</label>
                <input id="github" name="github" value={formData.github} onChange={handleChange} placeholder="https://github.com/..." className={inputClass} />
              </div>
              <div>
                <label className={labelClass} htmlFor="linkedin">LinkedIn URL</label>
                <input id="linkedin" name="linkedin" value={formData.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/..." className={inputClass} />
              </div>
              <div>
                <label className={labelClass} htmlFor="portfolio">Portfolio URL</label>
                <input id="portfolio" name="portfolio" value={formData.portfolio} onChange={handleChange} placeholder="https://yourwebsite.com" className={inputClass} />
              </div>
            </div>
          </div>

          <div className={`mt-10 pt-6 border-t flex flex-col sm:flex-row items-center justify-end space-y-3 sm:space-y-0 sm:space-x-4 ${isDark ? "border-gray-800" : "border-gray-100"}`}>
            <button
              type="button"
              onClick={() => navigate("/profile")}
              disabled={submitting}
              className={`w-full sm:w-auto px-6 py-2.5 rounded-xl font-medium transition-colors ${
                isDark 
                  ? "text-gray-300 hover:bg-gray-800 hover:text-white bg-gray-900 border border-gray-700" 
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 bg-white border border-gray-200"
              }`}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={submitting}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-md transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {submitting ? "Saving..." : isUpdate ? "Update Profile" : "Create Profile"}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

export default EditProfile;
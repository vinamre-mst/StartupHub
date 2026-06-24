import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext.jsx";
import { getProfile } from "../../services/profileService.js";

const Profile = () => {
  const { user, token } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile(token);
        setProfile(data.profile);
      } catch (error) {
        console.error("Profile loading stopped at API request error:", error);
      } finally {
        setLoading(false);
      }
    };
    
    if (token) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, [token]);

  if (loading) return <div>Loading profile...</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">My Profile</h1>
      <p className="text-gray-600">{user?.name}</p>
      {profile ? (
        <>
          <p className="mt-4">{profile.bio}</p>
          <div className="mt-4">
            <strong>Skills:</strong> {profile.skills ? profile.skills.join(", ") : "None"}
          </div>
        </>
      ) : (
        <p className="mt-4 text-gray-500">No profile details found. Please edit your profile.</p>
      )}
      <button
        onClick={() => navigate("/edit-profile")}
        className="mt-6 bg-blue-600 text-white px-4 py-2 rounded"
      >
        {profile ? "Edit Profile" : "Create Profile"}
      </button>
    </div>
  );
};

export default Profile;
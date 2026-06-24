import { Routes, Route } from "react-router-dom";


// Layout

import MainLayout from "../layouts/MainLayout.jsx";



// Pages

import LandingPage from "../pages/landing/LandingPage.jsx";

import Dashboard from "../pages/dashboard/Dashboard.jsx";



// Auth

import Register from "../pages/auth/Register.jsx";

import Login from "../pages/auth/Login.jsx";



// Startup

import CreateStartup from "../pages/startup/CreateStartup.jsx";

import Startups from "../pages/startup/Startups.jsx";

import StartupDetails from "../pages/startup/StartupDetails.jsx";

import MyStartups from "../pages/startup/MyStartups.jsx";

import EditStartup from "../pages/startup/EditStartup.jsx";



// Applications

import ApplyStartup from "../pages/applications/ApplyStartup.jsx";
import MyApplications from "../pages/applications/MyApplications.jsx";
import ManageApplications from "../pages/applications/ManageApplications.jsx";

// Profile
import Profile from "../pages/profile/Profile.jsx";
import EditProfile from "../pages/profile/EditProfile.jsx";



// Protection

import ProtectedRoute from "./ProtectedRoute.jsx";



// 404

import NotFound from "../pages/NotFound.jsx";





const AppRoutes = () => {


return (


<Routes>





<Route element={<MainLayout />}>



<Route

path="/"

element={<LandingPage />}

/>







<Route

path="/dashboard"

element={

<ProtectedRoute>

<Dashboard />

</ProtectedRoute>

}

/>









<Route

path="/create-startup"

element={

<ProtectedRoute>

<CreateStartup />

</ProtectedRoute>

}

/>









<Route

path="/startups"

element={

<ProtectedRoute>

<Startups />

</ProtectedRoute>

}

/>









<Route

path="/startup/:id"

element={

<ProtectedRoute>

<StartupDetails />

</ProtectedRoute>

}

/>









<Route

path="/my-startups"

element={

<ProtectedRoute>

<MyStartups />

</ProtectedRoute>

}

/>







{/* EDIT STARTUP */}

<Route

path="/edit-startup/:id"

element={

<ProtectedRoute>

<EditStartup />

</ProtectedRoute>

}

/>








{/* APPLICATIONS */}


<Route

path="/apply/:id"

element={

<ProtectedRoute>

<ApplyStartup />

</ProtectedRoute>

}

/>







<Route

path="/applications"

element={

<ProtectedRoute>

<MyApplications />

</ProtectedRoute>

}

/>








<Route
  path="/manage-applications"
  element={
    <ProtectedRoute>
      <ManageApplications />
    </ProtectedRoute>
  }
/>

{/* PROFILE */}
<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>
<Route
  path="/edit-profile"
  element={
    <ProtectedRoute>
      <EditProfile />
    </ProtectedRoute>
  }
/>






</Route>









{/* AUTH */}


<Route

path="/register"

element={<Register />}

/>





<Route

path="/login"

element={<Login />}

/>









{/* 404 */}


<Route

path="*"

element={<NotFound />}

/>







</Routes>


);


};



export default AppRoutes;
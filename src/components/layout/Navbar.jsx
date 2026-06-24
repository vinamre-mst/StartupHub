import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";
import { FaBars, FaTimes, FaRocket, FaSun, FaMoon } from "react-icons/fa";


const Navbar = () => {


const {user, logout} = useContext(AuthContext);
const {theme, toggleTheme} = useTheme();

const [open,setOpen] = useState(false);




return (


<nav className={`sticky top-0 z-50 shadow-sm border-b transition-colors ${theme === 'dark' ? 'bg-gray-900 border-gray-800' : 'bg-white/80 backdrop-blur-lg'}`}>


<div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">





{/* Logo */}


<Link

to="/"

className="flex items-center gap-2 text-2xl font-bold"

>


<span className="text-blue-600">

<FaRocket/>

</span>



<span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">

StartupHub

</span>



</Link>









{/* Desktop Menu */}


<div className="hidden md:flex items-center gap-7">





<Link

to="/"

className="text-gray-700 hover:text-blue-600 transition"

>

Home

</Link>







{

user ?


<>



<Link

to="/dashboard"

className="text-gray-700 hover:text-blue-600 transition"

>

Dashboard

</Link>






<Link

to="/startups"

className="text-gray-700 hover:text-blue-600 transition"

>

Explore

</Link>







<Link

to="/create-startup"

className="text-gray-700 hover:text-blue-600 transition"

>

Create Startup

</Link>







<Link

to="/profile"

className="text-gray-700 hover:text-blue-600 transition"

>

Profile

</Link>







<button

onClick={logout}

className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl transition"

>

Logout

</button>



</>



:



<>


<Link

to="/login"

className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl transition"

>

Login

</Link>


</>


}

<button
  onClick={toggleTheme}
  className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition ml-2"
>
  {theme === "light" ? <FaMoon className="text-gray-700" /> : <FaSun className="text-yellow-400" />}
</button>

</div>








{/* Mobile Button */}



<button

className="md:hidden text-2xl"

onClick={()=>setOpen(!open)}

>


{

open ?

<FaTimes/>

:

<FaBars/>

}



</button>







</div>









{/* Mobile Menu */}



{


open &&


<div className="md:hidden px-6 pb-5 space-y-4">





<Link

to="/"

className="block text-gray-700"

>

Home

</Link>








{


user ?


<>


<Link

to="/dashboard"

className="block text-gray-700"

>

Dashboard

</Link>




<Link

to="/startups"

className="block text-gray-700"

>

Explore Startups

</Link>





<Link

to="/create-startup"

className="block text-gray-700"

>

Create Startup

</Link>






<Link

to="/profile"

className="block text-gray-700"

>

Profile

</Link>





<button

onClick={logout}

className="bg-red-500 text-white px-5 py-2 rounded-xl"

>

Logout

</button>



</>


:

<>


<Link

to="/login"

className="block bg-blue-600 text-white text-center px-5 py-2 rounded-xl"

>

Login

</Link>


</>


}

<button
  onClick={toggleTheme}
  className="flex w-full items-center justify-center gap-2 p-2 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 transition text-gray-700 dark:text-gray-200"
>
  {theme === "light" ? <FaMoon /> : <FaSun className="text-yellow-400" />}
  <span>{theme === "light" ? "Dark Mode" : "Light Mode"}</span>
</button>



</div>



}



</nav>


);


};


export default Navbar;
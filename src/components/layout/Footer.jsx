import { FaRocket, FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";


const Footer = () => {


return (


<footer className="bg-slate-900 text-white mt-20">


<div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-10">



{/* Brand */}

<div>


<div className="flex items-center gap-2 text-2xl font-bold">


<FaRocket className="text-blue-400"/>


<span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">

StartupHub

</span>


</div>



<p className="text-gray-400 mt-4">

A platform where founders, developers and creators build the future together.

</p>


</div>






{/* Explore */}

<div>


<h3 className="font-bold text-lg">

Explore

</h3>


<div className="mt-4 space-y-3 text-gray-400">


<Link 
to="/startups"
className="block hover:text-white"
>

Startups

</Link>


<Link 
to="/register"
className="block hover:text-white"
>

Join Community

</Link>


<Link 
to="/dashboard"
className="block hover:text-white"
>

Dashboard

</Link>


</div>


</div>







{/* Company */}

<div>


<h3 className="font-bold text-lg">

Company

</h3>



<div className="mt-4 space-y-3 text-gray-400">


<p className="hover:text-white cursor-pointer">

About

</p>


<p className="hover:text-white cursor-pointer">

Contact

</p>


<p className="hover:text-white cursor-pointer">

Privacy

</p>


</div>


</div>







{/* Social */}

<div>


<h3 className="font-bold text-lg">

Follow Us

</h3>



<div className="flex gap-5 mt-5 text-2xl">


<FaGithub className="hover:text-blue-400 cursor-pointer"/>


<FaLinkedin className="hover:text-blue-400 cursor-pointer"/>


</div>


</div>





</div>






<div className="border-t border-gray-700 py-5 text-center text-gray-400">


StartupHub © 2026 | Build. Connect. Launch.


</div>






</footer>


);


};


export default Footer;
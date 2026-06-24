import { Link } from "react-router-dom";
import { FaRocket } from "react-icons/fa";


const CTASection = () => {


return (


<section className="relative py-28 px-6 overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700">






{/* Glow Effects */}


<div className="absolute top-0 left-20 w-72 h-72 bg-white rounded-full blur-3xl opacity-10"></div>


<div className="absolute bottom-0 right-20 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-20"></div>









<div className="max-w-5xl mx-auto text-center text-white relative z-10">







<div className="flex justify-center mb-6">


<div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-lg flex items-center justify-center text-3xl">


<FaRocket/>


</div>


</div>









<h2 className="text-4xl md:text-6xl font-extrabold leading-tight">


Ready To Build


<span className="block text-blue-100">


The Next Big Startup?


</span>


</h2>










<p className="mt-6 text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">


Join founders, developers, designers and investors building innovative products together.


</p>









<div className="mt-10 flex flex-wrap justify-center gap-5">







<Link


to="/register"


className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold shadow-lg hover:scale-105 transition"


>


Create Account 🚀


</Link>









<Link


to="/startups"


className="border-2 border-white px-10 py-4 rounded-xl font-bold hover:bg-white hover:text-blue-600 transition"


>


Explore Startups


</Link>







</div>









</div>







</section>



);


};



export default CTASection;
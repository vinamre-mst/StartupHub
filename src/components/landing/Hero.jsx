import { Link } from "react-router-dom";
import { FaRocket, FaUsers, FaCode, FaLightbulb } from "react-icons/fa";


const Hero = () => {


return (


<section className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 px-6">



{/* Background blobs */}


<div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-40"></div>

<div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-40"></div>





<div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">





{/* LEFT */}


<div>



<div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">

<FaRocket/>

Build the future together

</div>






<h1 className="mt-6 text-5xl md:text-6xl font-extrabold leading-tight text-gray-900">


Turn Ideas Into

<span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">

Successful Startups

</span>


</h1>







<p className="mt-6 text-lg text-gray-600 max-w-xl">


StartupHub connects founders, developers, designers and mentors to transform ideas into real products.


</p>








<div className="mt-8 flex flex-wrap gap-5">



<Link

to="/register"

className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg transition hover:-translate-y-1"

>


Start Building 🚀


</Link>







<Link

to="/startups"

className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-blue-50 transition"

>


Explore Startups


</Link>



</div>










{/* Stats */}



<div className="mt-12 grid grid-cols-3 gap-6">





<div>

<h3 className="text-3xl font-bold">

500+

</h3>

<p className="text-gray-500">

Founders

</p>

</div>






<div>

<h3 className="text-3xl font-bold">

1000+

</h3>

<p className="text-gray-500">

Developers

</p>

</div>







<div>

<h3 className="text-3xl font-bold">

200+

</h3>

<p className="text-gray-500">

Startups

</p>

</div>





</div>



</div>










{/* RIGHT CARD */}



<div className="flex justify-center">





<div className="bg-white/70 backdrop-blur-xl shadow-2xl rounded-3xl p-8 max-w-md">





<img

src="/src/assets/images/hero.png"

alt="startup"

className="w-full"

 />







<div className="grid grid-cols-3 gap-4 mt-6">



<div className="bg-blue-50 p-4 rounded-xl text-center">

<FaUsers className="mx-auto text-blue-600 text-xl"/>

<p className="text-sm mt-2">

Teams

</p>

</div>





<div className="bg-purple-50 p-4 rounded-xl text-center">

<FaCode className="mx-auto text-purple-600 text-xl"/>

<p className="text-sm mt-2">

Develop

</p>

</div>







<div className="bg-green-50 p-4 rounded-xl text-center">

<FaLightbulb className="mx-auto text-green-600 text-xl"/>

<p className="text-sm mt-2">

Ideas

</p>

</div>





</div>







</div>




</div>







</div>





</section>


);


};


export default Hero;
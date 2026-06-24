import {
  FaLightbulb,
  FaUsers,
  FaUserTie,
  FaBriefcase
} from "react-icons/fa";


const Features = () => {



const features = [


{
icon:<FaLightbulb />,
title:"Startup Ideas",
description:
"Discover innovative ideas and explore startups that need your skills.",
color:"from-yellow-400 to-orange-500"
},



{
icon:<FaUsers />,
title:"Team Formation",
description:
"Find developers, designers and founders to build your dream team.",
color:"from-blue-500 to-cyan-500"
},



{
icon:<FaUserTie />,
title:"Mentorship",
description:
"Connect with experienced mentors and get startup guidance.",
color:"from-purple-500 to-pink-500"
},



{
icon:<FaBriefcase />,
title:"Portfolio",
description:
"Show your skills, projects and achievements to the community.",
color:"from-green-500 to-emerald-500"
}


];






return (



<section className="relative py-24 px-6 overflow-hidden bg-gradient-to-b from-white via-blue-50 to-purple-50">



{/* Background Effects */}


<div className="absolute top-10 left-10 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-30"></div>


<div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-30"></div>






<div className="max-w-7xl mx-auto relative z-10">






<h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900">


Everything You Need To


<span className="block mt-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">

Build A Startup

</span>


</h2>








<p className="text-center text-gray-600 mt-5 max-w-2xl mx-auto text-lg">


One powerful platform connecting founders, developers, designers and mentors to build the future.


</p>









<div className="grid md:grid-cols-4 gap-8 mt-14">







{

features.map((feature,index)=>(




<div


key={index}


className="group bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-lg hover:shadow-2xl transition duration-500 hover:-translate-y-3 border border-white"



>









<div

className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-white text-3xl shadow-lg group-hover:scale-110 transition duration-300`}

>


{feature.icon}


</div>










<h3 className="text-xl font-bold mt-6 text-gray-900">


{feature.title}


</h3>










<p className="text-gray-600 mt-4 leading-relaxed">


{feature.description}


</p>









<button

className="mt-6 text-blue-600 font-semibold opacity-0 group-hover:opacity-100 transition"

>


Learn More →

</button>








</div>





))


}







</div>






</div>







</section>




);


};



export default Features;
import { FaRocket } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


const StartupShowcase = () => {


const navigate = useNavigate();



const startups = [


{
id:1,
name:"AI Health Assistant",
category:"Healthcare AI",
description:
"AI platform helping doctors analyze patient data faster.",
skills:["React","Python","AI"],
color:"from-blue-500 to-cyan-500"
},



{
id:2,
name:"Green Energy Hub",
category:"CleanTech",
description:
"Building solutions for renewable energy management.",
skills:["Node.js","MongoDB","IoT"],
color:"from-green-500 to-emerald-500"
},



{
id:3,
name:"FinTech Connect",
category:"Finance",
description:
"Smart financial tools for modern businesses.",
skills:["React","Express","Blockchain"],
color:"from-purple-500 to-pink-500"
}



];







return (


<section className="relative py-24 px-6 overflow-hidden bg-gradient-to-b from-white via-blue-50 to-purple-50">





<div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-30"></div>


<div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-30"></div>







<div className="max-w-7xl mx-auto relative z-10">





<h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900">


Explore

<span className="block mt-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">

Growing Startups

</span>


</h2>






<p className="text-center text-gray-600 mt-5 text-lg">

Discover ideas, join teams and build innovative products together.

</p>








<div className="grid md:grid-cols-3 gap-10 mt-14">






{

startups.map((startup)=>(





<div


key={startup.id}


className="group bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-lg hover:shadow-2xl border border-white transition duration-500 hover:-translate-y-3"


>







<div className="flex items-center gap-4">


<div


className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${startup.color} text-white flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition`}


>


<FaRocket/>


</div>






<div>


<h3 className="text-xl font-bold text-gray-900">

{startup.name}

</h3>


</div>


</div>







<span className="inline-block mt-6 bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-semibold">


{startup.category}


</span>







<p className="text-gray-600 mt-5 leading-relaxed">

{startup.description}

</p>








<div className="flex flex-wrap gap-2 mt-6">


{

startup.skills.map((skill,i)=>(


<span

key={i}

className="bg-gray-100 px-4 py-2 rounded-full text-sm font-medium"

>

{skill}

</span>


))

}



</div>








<button


onClick={()=>navigate(`/apply/${startup.id}`)}


className={`mt-8 w-full bg-gradient-to-r ${startup.color} text-white py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition`}


>


Join Team 🚀


</button>






</div>



))


}




</div>







</div>







</section>


);


};


export default StartupShowcase;
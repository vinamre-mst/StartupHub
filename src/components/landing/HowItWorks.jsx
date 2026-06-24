import {
  FaUserPlus,
  FaIdCard,
  FaRocket,
  FaHandshake
} from "react-icons/fa";



const HowItWorks = () => {



const steps = [


{
icon:<FaUserPlus />,
title:"Create Account",
text:"Register and choose your role as founder, developer, designer or investor.",
color:"from-blue-500 to-cyan-500"
},



{
icon:<FaIdCard />,
title:"Build Profile",
text:"Add your skills, experience, projects and portfolio.",
color:"from-purple-500 to-pink-500"
},



{
icon:<FaRocket />,
title:"Join Startups",
text:"Discover startup ideas or create your own startup project.",
color:"from-orange-400 to-red-500"
},



{
icon:<FaHandshake />,
title:"Collaborate",
text:"Work with teams, mentors and investors to grow.",
color:"from-green-500 to-emerald-500"
}


];






return (



<section className="relative py-24 px-6 overflow-hidden bg-gradient-to-b from-blue-50 via-white to-purple-50">





{/* Background blur */}

<div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-30"></div>


<div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-30"></div>









<div className="max-w-7xl mx-auto relative z-10">







<h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900">


How


<span className="block mt-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">

StartupHub Works

</span>


</h2>









<p className="text-center text-gray-600 mt-5 text-lg">


From idea to execution in four simple steps.


</p>









<div className="grid md:grid-cols-4 gap-10 mt-16">







{

steps.map((step,index)=>(




<div

key={index}

className="relative group"



>









{/* Step Number */}


<div className="absolute -top-5 left-1/2 -translate-x-1/2 z-20">


<div className="w-11 h-11 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center font-bold shadow-lg group-hover:scale-110 transition">


{index+1}


</div>


</div>













<div className="bg-white/80 backdrop-blur-lg border border-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition duration-500 hover:-translate-y-3">







<div


className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-r ${step.color} text-white flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition`}


>


{step.icon}


</div>










<h3 className="mt-7 text-xl font-bold text-gray-900 text-center">


{step.title}


</h3>









<p className="mt-4 text-gray-600 leading-relaxed text-center">


{step.text}


</p>









</div>









{

index !== steps.length-1 &&


<div className="hidden md:block absolute top-1/2 -right-8 text-4xl text-blue-500">


→


</div>


}









</div>





))


}









</div>









</div>









</section>



);


};



export default HowItWorks;
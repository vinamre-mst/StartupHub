import {
  FaQuoteLeft,
  FaStar
} from "react-icons/fa";



const Testimonials = () => {



const reviews = [



{
name:"Aarav Sharma",
role:"Startup Founder",
text:
"StartupHub helped me find developers and build my first product team.",
avatar:"AS"
},



{
name:"Riya Patel",
role:"Frontend Developer",
text:
"I discovered amazing startup ideas and collaborated with talented founders.",
avatar:"RP"
},



{
name:"Kabir Singh",
role:"Mentor",
text:
"A great place where experienced people can guide upcoming entrepreneurs.",
avatar:"KS"
}



];







return (



<section className="relative py-24 px-6 overflow-hidden bg-gradient-to-b from-white via-blue-50 to-purple-50">






{/* Background */}


<div className="absolute top-10 left-10 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-30"></div>


<div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-30"></div>








<div className="max-w-7xl mx-auto relative z-10">







<h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900">


What Our


<span className="block mt-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">

Community Says

</span>


</h2>










<p className="text-center text-gray-600 mt-5 text-lg">


Real stories from founders, developers and mentors.


</p>









<div className="grid md:grid-cols-3 gap-10 mt-14">







{

reviews.map((review,index)=>(






<div


key={index}


className="group bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-lg hover:shadow-2xl border border-white transition duration-500 hover:-translate-y-3"



>









{/* Quote Icon */}



<div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 transition">


<FaQuoteLeft/>


</div>









<p className="mt-6 text-gray-600 leading-relaxed italic">


"{review.text}"


</p>









<div className="flex gap-1 mt-6 text-yellow-400">


<FaStar/>
<FaStar/>
<FaStar/>
<FaStar/>
<FaStar/>


</div>









<div className="flex items-center gap-4 mt-8">





<div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center font-bold">


{review.avatar}


</div>






<div>


<h3 className="text-xl font-bold text-gray-900">


{review.name}


</h3>



<p className="text-gray-500">


{review.role}


</p>



</div>







</div>








</div>






))


}









</div>








</div>







</section>




);



};



export default Testimonials;
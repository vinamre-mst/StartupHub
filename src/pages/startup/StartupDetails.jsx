import { useParams, useNavigate } from "react-router-dom";

import { useEffect, useState } from "react";

import { FaRocket, FaUser } from "react-icons/fa";

import API from "../../api/axios.js";





const StartupDetails = () => {



const {id} = useParams();

const navigate = useNavigate();





const [startup,setStartup] = useState(null);

const [loading,setLoading] = useState(true);

const [error,setError] = useState("");







useEffect(()=>{



const fetchStartup = async()=>{


try{



const response = await API.get(

`/startups/${id}`

);



setStartup(response.data);



}



catch(error){



console.log(

error.response?.data || error.message

);



setError(

error.response?.data?.message ||

"Failed to load startup"

);



}



finally{


setLoading(false);


}




};



fetchStartup();



},[id]);









if(loading){


return(

<div className="min-h-screen flex items-center justify-center">


<h1 className="text-3xl font-bold">

Loading startup 🚀

</h1>


</div>


);


}









if(error || !startup){


return(


<div className="min-h-screen flex items-center justify-center">


<h1 className="text-3xl font-bold">


{error || "Startup Not Found"}


</h1>


</div>


);


}











return(



<div className="min-h-screen bg-gray-100 p-8">



<div className="max-w-5xl mx-auto">







<div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white shadow-xl">






<div className="flex items-center gap-5">






<div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center text-4xl">


<FaRocket/>


</div>







<div>


<h1 className="text-4xl font-bold">


{startup.name}


</h1>



<p className="mt-2 text-blue-100">


{startup.category}


</p>



</div>





</div>









<p className="mt-6 text-lg">


{startup.description}


</p>






</div>









<div className="grid md:grid-cols-3 gap-8 mt-10">







<div className="md:col-span-2 bg-white rounded-3xl shadow p-8">






<h2 className="text-2xl font-bold">


Required Skills


</h2>







<div className="flex flex-wrap gap-3 mt-6">






{

startup.skills?.map((skill,index)=>(



<span

key={index}

className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-semibold"

>


{skill}


</span>


))


}







</div>









<h2 className="text-2xl font-bold mt-10">


Startup Information


</h2>









<div className="mt-5 bg-gray-100 p-5 rounded-xl">






<p>


<b>Founder:</b>{" "}


{startup.founder?.name || "Founder"}


</p>








<p className="mt-2">


<b>Email:</b>{" "}


{startup.founder?.email || "Not available"}


</p>








<p className="mt-2">


<b>Category:</b>{" "}


{startup.category}


</p>






</div>







</div>









<div className="bg-white rounded-3xl shadow p-8 h-fit">






<h2 className="text-xl font-bold">


Founder


</h2>









<div className="mt-5 bg-blue-50 rounded-xl p-5">





<FaUser className="text-blue-600 text-3xl"/>







<p className="mt-3 text-lg font-bold">


{startup.founder?.name || "Founder"}


</p>







</div>









<button


onClick={()=>navigate(`/apply/${startup._id}`)}


className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold"


>


Join Team 🚀


</button>









</div>







</div>






</div>






</div>



);



};





export default StartupDetails;
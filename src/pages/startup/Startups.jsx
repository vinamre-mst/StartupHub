import { useEffect, useState } from "react";

import StartupCard from "../../components/startup/StartupCard.jsx";

import API from "../../api/axios.js";



const Startups = () => {



const [startups,setStartups] = useState([]);

const [loading,setLoading] = useState(true);

const [error,setError] = useState("");








const fetchStartups = async()=>{


try{


const response = await API.get("/startups");



setStartups(response.data || []);



}

catch(error){



console.log(

error.response?.data || error.message

);



setError(

error.response?.data?.message ||

"Failed to load startups"

);



}

finally{


setLoading(false);


}



};









useEffect(()=>{


fetchStartups();


},[]);











if(loading){


return(


<div className="min-h-screen flex items-center justify-center">


<h1 className="text-2xl font-bold">


Loading startups 🚀


</h1>


</div>


);


}









return(



<div className="min-h-screen bg-gray-100 p-8">





<div className="max-w-7xl mx-auto">






<h1 className="text-4xl font-bold">


Explore Startups 🚀


</h1>







<p className="text-gray-600 mt-2">


Find ideas and collaborate with founders.


</p>








{

error &&


<p className="text-red-600 mt-5">


{error}


</p>


}









{

startups.length > 0 ?





<div className="grid md:grid-cols-3 gap-8 mt-10">






{

startups.map((startup)=>(



<StartupCard


key={startup._id}


startup={startup}


/>



))


}







</div>






:





<div className="bg-white rounded-xl shadow p-6 mt-10">


<p className="text-gray-500">


No startups available


</p>


</div>





}






</div>






</div>



);



};



export default Startups;
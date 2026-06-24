import { useContext, useEffect, useState } from "react";

import { AuthContext } from "../../context/AuthContext.jsx";

import { Link } from "react-router-dom";

import API from "../../api/axios.js";

import { FaRocket } from "react-icons/fa";




const MyStartups = () => {


const { token } = useContext(AuthContext);


const [startups,setStartups] = useState([]);

const [loading,setLoading] = useState(true);

const [error,setError] = useState("");






const fetchMyStartups = async()=>{


try{


setLoading(true);

setError("");



const response = await API.get(

"/startups/my",

{

headers:{

Authorization:`Bearer ${token}`

}

}

);



setStartups(response.data);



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


if(token){

fetchMyStartups();

}

else{

setLoading(false);

}



},[token]);









const deleteStartup = async(id)=>{


const confirmDelete = window.confirm(

"Delete this startup?"

);



if(!confirmDelete)

return;





try{


await API.delete(

`/startups/${id}`,

{

headers:{

Authorization:`Bearer ${token}`

}

}

);





setStartups(

prev =>

prev.filter(

startup => startup._id !== id

)

);



}

catch(error){


console.log(

error.response?.data || error.message

);


}



};









if(loading){


return(

<div className="p-8 text-center">

<h1 className="text-2xl font-bold">

Loading your startups 🚀

</h1>

</div>

);

}








return (



<div className="min-h-screen bg-gray-100 p-8">



<div className="max-w-6xl mx-auto">





<h1 className="text-4xl font-bold">

My Startups 🚀

</h1>



<p className="text-gray-600 mt-2">

Manage startups you created.

</p>







{

error &&

<p className="text-red-600 mt-5">

{error}

</p>

}










{

startups.length > 0 ? (



<div className="grid md:grid-cols-3 gap-8 mt-10">





{

startups.map((startup)=>(



<div

key={startup._id}

className="bg-white rounded-3xl shadow p-7"

>





<div className="flex items-center gap-4">


<div className="w-14 h-14 rounded-xl bg-blue-600 text-white flex items-center justify-center text-2xl">


<FaRocket/>


</div>



<h2 className="text-xl font-bold">

{startup.name}

</h2>



</div>







<p className="mt-5 text-gray-600">

{startup.description}

</p>







<span className="inline-block mt-5 bg-blue-100 text-blue-700 px-4 py-1 rounded-full">

{startup.category}

</span>








<div className="mt-6 space-y-3">





<Link

to={`/startup/${startup._id}`}

className="block text-center bg-blue-600 text-white py-3 rounded-xl"

>

View Startup

</Link>








<Link

to={`/edit-startup/${startup._id}`}

className="block text-center border border-blue-600 text-blue-600 py-3 rounded-xl"

>

Edit Startup

</Link>








<button

onClick={()=>deleteStartup(startup._id)}

className="w-full bg-red-600 text-white py-3 rounded-xl"

>

Delete Startup

</button>








<Link

to="/manage-applications"

className="block text-center border border-green-600 text-green-600 py-3 rounded-xl"

>

Manage Applications

</Link>





</div>





</div>



))


}



</div>



)

:



<div className="bg-white p-8 rounded-xl mt-8">


<p className="text-gray-500">

You have not created any startup yet.

</p>


</div>



}






</div>



</div>


);



};



export default MyStartups;
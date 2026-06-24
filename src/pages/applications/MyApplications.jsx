import { useEffect, useState } from "react";

import API from "../../api/axios.js";



const MyApplications = () => {



const [applications,setApplications] = useState([]);

const [loading,setLoading] = useState(true);

const [error,setError] = useState("");







useEffect(()=>{



const fetchApplications = async()=>{


try{


const token = localStorage.getItem("token");



const response = await API.get(


"/applications/my",


{


headers:{


Authorization:`Bearer ${token}`


}


}


);





setApplications(response.data);




}

catch(error){



console.log(

error.response?.data || error.message

);



setError(

error.response?.data?.message ||

"Failed to load applications"

);



}

finally{


setLoading(false);


}




};





fetchApplications();




},[]);









const statusStyle=(status)=>{


if(status==="accepted")

return "bg-green-100 text-green-700";



if(status==="rejected")

return "bg-red-100 text-red-700";



return "bg-yellow-100 text-yellow-700";


};









if(loading){


return(

<div className="min-h-screen flex items-center justify-center">


<h1 className="text-3xl font-bold">

Loading applications...

</h1>


</div>


);


}









return (



<div className="min-h-screen bg-gray-100 p-8">





<div className="max-w-5xl mx-auto">






<h1 className="text-4xl font-bold">

My Applications

</h1>







{

error &&

<p className="text-red-600 mt-4">

{error}

</p>

}









{

applications.length > 0 ? (



applications.map((application)=>(




<div


key={application._id}


className="bg-white shadow rounded-2xl p-6 mt-8"


>








<h2 className="text-2xl font-bold">


{

application.startup?.name ||

"Startup"


}


</h2>








<div className="mt-4 space-y-3">







<p>


<b>Category:</b>

{" "}

{application.startup?.category || "N/A"}


</p>








<p className="text-gray-600">


{application.message}


</p>








<p className="text-sm text-gray-400">


Applied on:

{" "}

{

new Date(

application.createdAt

).toLocaleDateString()

}


</p>






</div>









<div className="mt-5">



<span


className={`px-4 py-2 rounded-full ${statusStyle(application.status)}`}


>


{

application.status || "pending"

}


</span>





</div>








</div>





))



)

:

(



<div className="bg-white p-6 rounded-xl mt-8">


<p className="text-gray-500">

No applications yet

</p>


</div>



)



}









</div>





</div>



);



};



export default MyApplications;
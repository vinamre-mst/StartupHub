import { useEffect, useState, useContext } from "react";

import { AuthContext } from "../../context/AuthContext.jsx";

import API from "../../api/axios.js";



const ManageApplications = () => {



const {user} = useContext(AuthContext);



const [applications,setApplications] = useState([]);

const [startups,setStartups] = useState([]);

const [loading,setLoading] = useState(true);









useEffect(()=>{



const fetchApplications = async()=>{


try{



const token = localStorage.getItem("token");





// get founder startups

const startupResponse = await API.get(


"/startups/my",


{

headers:{


Authorization:`Bearer ${token}`


}

}


);





const myStartups = startupResponse.data;



setStartups(myStartups);







let allApplications = [];





for(const startup of myStartups){



const response = await API.get(


`/applications/startup/${startup._id}`,


{


headers:{


Authorization:`Bearer ${token}`


}


}


);



allApplications = [


...allApplications,


...response.data


];



}







setApplications(allApplications);



}

catch(error){



console.log(

error.response?.data || error.message

);



}

finally{


setLoading(false);


}



};






fetchApplications();




},[]);











const updateStatus = async(id,status)=>{



try{



const token = localStorage.getItem("token");





const response = await API.patch(


`/applications/${id}/status`,


{


status


},


{


headers:{


Authorization:`Bearer ${token}`


}


}


);







setApplications(


applications.map((app)=>


app._id === id

?

{

...app,

status:response.data.application.status

}


:

app


)


);





}

catch(error){


console.log(

error.response?.data || error.message

);



}



};









const getStartupName=(id)=>{


const startup = startups.find(


(item)=>item._id === id


);


return startup?.name || "Startup";


};









if(loading){


return(

<div className="min-h-screen flex items-center justify-center">


<h1 className="text-3xl font-bold">

Loading...

</h1>


</div>

)

}









return (



<div className="min-h-screen bg-gray-100 p-8">





<div className="max-w-5xl mx-auto">






<h1 className="text-4xl font-bold">

Manage Applications

</h1>









{

applications.length > 0 ?



applications.map((app)=>(





<div


key={app._id}


className="bg-white rounded-2xl shadow p-6 mt-8"


>







<h2 className="text-2xl font-bold">


{

app.startup?.name ||

getStartupName(app.startup)

}


</h2>








<div className="mt-4 space-y-3">



<p>

<b>Applicant:</b>

{" "}

{

app.user?.name ||

"User"

}


</p>





<p>

<b>Email:</b>

{" "}

{

app.user?.email

}


</p>







<p className="text-gray-600">

{app.message}

</p>





</div>










<span


className={

app.status==="accepted"

?

"inline-block mt-5 bg-green-100 text-green-700 px-4 py-2 rounded-full"

:

app.status==="rejected"

?

"inline-block mt-5 bg-red-100 text-red-700 px-4 py-2 rounded-full"

:

"inline-block mt-5 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full"


}


>


{app.status || "pending"}


</span>









<div className="flex gap-4 mt-6">






<button


onClick={()=>updateStatus(app._id,"accepted")}


className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"


>

Accept

</button>










<button


onClick={()=>updateStatus(app._id,"rejected")}


className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg"


>

Reject

</button>








</div>







</div>







))




:



<div className="bg-white p-6 rounded-xl mt-8">


<p className="text-gray-500">

No applications received

</p>


</div>








}







</div>






</div>



);


};



export default ManageApplications;
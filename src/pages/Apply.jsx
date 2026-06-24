import { useState } from "react";

import { useParams, useNavigate } from "react-router-dom";

import API from "../../api/axios.js";



const Apply = () => {



const {id} = useParams();

const navigate = useNavigate();



const [message,setMessage] = useState("");

const [error,setError] = useState("");

const [loading,setLoading] = useState(false);







const handleSubmit = async(e)=>{


e.preventDefault();


setError("");



try{


setLoading(true);



const token = localStorage.getItem("token");



const response = await API.post(


"/applications",


{


startupId:id,


message


},


{


headers:{


Authorization:`Bearer ${token}`


}


}



);





console.log(response.data);



alert("Application sent successfully 🚀");



navigate("/startups");



}

catch(error){


console.log(

error.response?.data || error.message

);



setError(

error.response?.data?.message ||

"Application failed"

);


}

finally{


setLoading(false);


}




};








return(



<div className="min-h-screen bg-gray-100 p-8">





<div className="max-w-2xl mx-auto bg-white rounded-3xl shadow p-8">





<h1 className="text-3xl font-bold">

Join Startup Team 🚀

</h1>





<p className="text-gray-600 mt-2">

Tell the founder why you want to join.

</p>








{

error &&

<p className="text-red-600 mt-4">

{error}

</p>

}









<form

onSubmit={handleSubmit}

className="mt-8 space-y-5"

>







<textarea


value={message}


onChange={(e)=>setMessage(e.target.value)}


placeholder="I want to join because..."


rows="6"


className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-500"


/>








<button


disabled={loading}


className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold"


>



{

loading

?

"Sending..."

:

"Submit Application 🚀"

}



</button>









</form>







</div>







</div>



);


};



export default Apply;
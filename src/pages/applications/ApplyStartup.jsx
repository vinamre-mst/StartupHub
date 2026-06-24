import { useState } from "react";

import { useParams, useNavigate } from "react-router-dom";

import API from "../../api/axios.js";



const ApplyStartup = () => {



const { id } = useParams();

const navigate = useNavigate();






const [formData,setFormData] = useState({


name:"",

role:"",

skills:"",

message:""


});



const [error,setError] = useState("");

const [loading,setLoading] = useState(false);









const handleChange=(e)=>{


setFormData({


...formData,


[e.target.name]:e.target.value


});


};









const handleSubmit = async(e)=>{


e.preventDefault();


setError("");





if(

!formData.role ||

!formData.message

){


setError("Please fill required fields");


return;


}







try{



setLoading(true);




const token = localStorage.getItem("token");





const response = await API.post(


"/applications",


{


startupId:id,


message:

`

Name: ${formData.name}

Role: ${formData.role}

Skills: ${formData.skills}

Message: ${formData.message}

`


},


{


headers:{


Authorization:`Bearer ${token}`


}


}



);





console.log(response.data);





alert("Application sent successfully 🚀");



navigate("/applications");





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









return (



<div className="min-h-screen bg-gray-100 p-8">





<div className="max-w-xl mx-auto bg-white shadow-xl rounded-2xl p-8">





<h1 className="text-3xl font-bold">

Join Startup Team 🚀

</h1>







<p className="text-gray-600 mt-2">

Tell founder why you are the right fit.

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








<input


name="name"


value={formData.name}


onChange={handleChange}


placeholder="Your Name"


className="w-full border rounded-lg px-4 py-3"


/>









<input


name="role"


value={formData.role}


onChange={handleChange}


placeholder="Your Role (Frontend Developer)"


className="w-full border rounded-lg px-4 py-3"


/>









<input


name="skills"


value={formData.skills}


onChange={handleChange}


placeholder="Skills (React, Node, MongoDB)"


className="w-full border rounded-lg px-4 py-3"


/>









<textarea


name="message"


rows="5"


value={formData.message}


onChange={handleChange}


placeholder="Why do you want to join this startup?"


className="w-full border rounded-lg p-4"


/>









<button


disabled={loading}


className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"


>



{

loading

?

"Sending..."

:

"Send Application 🚀"

}



</button>









</form>







</div>







</div>



);


};



export default ApplyStartup;
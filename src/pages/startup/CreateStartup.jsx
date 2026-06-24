import { useState } from "react";

import { useNavigate } from "react-router-dom";

import API from "../../api/axios.js";




const CreateStartup = () => {



const navigate = useNavigate();




const [error,setError] = useState("");





const [startup,setStartup] = useState({

name:"",

category:"",

description:"",

skills:""

});









const handleChange=(e)=>{


setStartup({

...startup,

[e.target.name]:e.target.value

});


};









const handleSubmit = async(e)=>{


e.preventDefault();


setError("");







if(

!startup.name ||

!startup.category ||

!startup.description ||

!startup.skills

){


setError("Please fill all startup details");


return;


}








try{



const token = localStorage.getItem("token");






const response = await API.post(

"/startups",



{


name:startup.name,


category:startup.category,


description:startup.description,


skills:

startup.skills

.split(",")

.map(skill=>skill.trim())


},




{


headers:{


Authorization:`Bearer ${token}`


}


}



);





console.log(response.data);







setStartup({

name:"",

category:"",

description:"",

skills:""

});







alert("Startup created successfully 🚀");





navigate("/my-startups");





}

catch(error){



console.log(

error.response?.data || error.message

);




setError(

error.response?.data?.message ||

"Startup creation failed"

);



}





};









return (



<div className="min-h-screen bg-gray-100 p-8">





<div className="max-w-3xl mx-auto bg-white rounded-2xl shadow p-8">





<h1 className="text-3xl font-bold">

Create Your Startup 🚀

</h1>





<p className="text-gray-600 mt-2">

Share your idea and find the right team.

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

value={startup.name}

onChange={handleChange}

placeholder="Startup Name"

className="w-full px-4 py-3 border rounded-lg"

/>








<input

name="category"

value={startup.category}

onChange={handleChange}

placeholder="Category"

className="w-full px-4 py-3 border rounded-lg"

/>








<textarea

name="description"

value={startup.description}

onChange={handleChange}

placeholder="Describe your startup idea"

rows="5"

className="w-full px-4 py-3 border rounded-lg"

/>








<input

name="skills"

value={startup.skills}

onChange={handleChange}

placeholder="React, Node, AI"

className="w-full px-4 py-3 border rounded-lg"

/>








<button

className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold"

>


Create Startup 🚀


</button>







</form>






</div>





</div>



);



};



export default CreateStartup;
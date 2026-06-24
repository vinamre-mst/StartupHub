import { useEffect, useState, useContext } from "react";

import { useParams, useNavigate } from "react-router-dom";

import { AuthContext } from "../../context/AuthContext.jsx";

import API from "../../api/axios.js";





const EditStartup = () => {



const {id} = useParams();

const navigate = useNavigate();



const {token} = useContext(AuthContext);





const [loading,setLoading] = useState(true);

const [updating,setUpdating] = useState(false);

const [error,setError] = useState("");





const [startup,setStartup] = useState({

name:"",

category:"",

description:"",

skills:""

});









// GET STARTUP DATA

const fetchStartup = async()=>{


try{


const response = await API.get(

`/startups/${id}`

);





const data = response.data;





setStartup({


name:data.name || "",


category:data.category || "",


description:data.description || "",


skills:


Array.isArray(data.skills)


?


data.skills.join(", ")


:


data.skills || ""



});



}



catch(error){



console.log(

error.response?.data || error.message

);



setError(

"Failed to load startup"

);



}



finally{


setLoading(false);


}



};









useEffect(()=>{


fetchStartup();


},[id]);











// INPUT CHANGE

const handleChange=(e)=>{


setStartup({

...startup,

[e.target.name]:e.target.value


});


};











// UPDATE STARTUP

const handleSubmit = async(e)=>{


e.preventDefault();



try{



setUpdating(true);



const response = await API.put(


`/startups/${id}`,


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



alert(

"Startup updated successfully 🚀"

);



navigate("/my-startups");





}



catch(error){



console.log(

error.response?.data || error.message

);



setError(

error.response?.data?.message ||

"Update failed"

);



}



finally{


setUpdating(false);


}



};













if(loading){


return(


<div className="p-8 text-center">


<h1 className="text-2xl font-bold">

Loading startup...

</h1>


</div>


);


}









return(



<div className="min-h-screen bg-gray-100 p-8">





<div className="max-w-xl mx-auto bg-white rounded-2xl shadow p-8">







<h1 className="text-3xl font-bold">

Edit Startup 🚀

</h1>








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


className="w-full border px-4 py-3 rounded-lg"


/>









<input


name="category"


value={startup.category}


onChange={handleChange}


placeholder="Category"


className="w-full border px-4 py-3 rounded-lg"


/>









<textarea


name="description"


value={startup.description}


onChange={handleChange}


placeholder="Description"


rows="5"


className="w-full border px-4 py-3 rounded-lg"


/>









<input


name="skills"


value={startup.skills}


onChange={handleChange}


placeholder="React, Node, MongoDB"


className="w-full border px-4 py-3 rounded-lg"


/>









<button


disabled={updating}


className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold"


>


{

updating

?

"Updating..."

:

"Update Startup 🚀"

}



</button>









</form>








</div>







</div>



);



};





export default EditStartup;
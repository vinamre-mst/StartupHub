import { Navigate } from "react-router-dom";

import { useContext } from "react";

import { AuthContext } from "../context/AuthContext.jsx";



const ProtectedRoute = ({children}) => {



const {user, loading} = useContext(AuthContext);





if(loading){


return (


<div className="min-h-screen flex items-center justify-center bg-gray-100">


<div className="bg-white shadow-xl rounded-2xl p-8 text-center">


<h1 className="text-3xl font-bold text-blue-600">

StartupHub 🚀

</h1>



<p className="mt-3 text-gray-600">

Checking authentication...

</p>



</div>


</div>


);


}






if(!user){


return (


<Navigate

to="/login"

replace


/>


);


}





return children;



};





export default ProtectedRoute;
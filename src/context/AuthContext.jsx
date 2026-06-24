import { createContext, useState } from "react";

import API from "../api/axios.js";


export const AuthContext = createContext();



const AuthProvider = ({children}) => {



const [loading,setLoading] = useState(false);



const [user,setUser] = useState(

JSON.parse(localStorage.getItem("user")) || null

);




const [token,setToken] = useState(

localStorage.getItem("token") || null

);







// REGISTER

const register = async(data)=>{


try{


setLoading(true);



const response = await API.post(

"/auth/register",

data

);



const userData = response.data.user;



localStorage.setItem(

"user",

JSON.stringify(userData)

);



setUser(userData);



return true;



}


catch(error){


console.log(

error.response?.data || error.message

);



alert(

error.response?.data?.message ||

"Registration failed"

);



return false;


}


finally{


setLoading(false);


}



};









// LOGIN

const login = async(data)=>{


try{


setLoading(true);



const response = await API.post(

"/auth/login",

data

);



const userData = response.data.user;


const userToken = response.data.token;





localStorage.setItem(

"user",

JSON.stringify(userData)

);




localStorage.setItem(

"token",

userToken

);






setUser(userData);



setToken(userToken);






return true;



}



catch(error){


console.log(

error.response?.data || error.message

);



alert(

error.response?.data?.message ||

"Login failed"

);



return false;



}



finally{


setLoading(false);


}



};











// LOGOUT

const logout = ()=>{


localStorage.removeItem("user");


localStorage.removeItem("token");



setUser(null);


setToken(null);



};











return(


<AuthContext.Provider


value={{


user,

token,

loading,

register,

login,

logout



}}


>


{children}


</AuthContext.Provider>



);



};





export default AuthProvider;
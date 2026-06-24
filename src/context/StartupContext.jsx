import { createContext } from "react";


export const StartupContext = createContext();



export const StartupProvider = ({children}) => {



return (



<StartupContext.Provider

value={{}}

>


{children}



</StartupContext.Provider>



);



};
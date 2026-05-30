import React ,{Children, createContext,useContext} from "react";

const UserContext=createContext();

export const UserProvider=({Children})=>{

    return(
    <UserContext.Provider value={{ name:"prasad",age:19}}>
        {Children}
    </UserContext.Provider >
    );
};
export const useUserContext=()=>useContext(UserContext);
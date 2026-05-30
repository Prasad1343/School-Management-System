import React from "react";
import {useUserContext } from "./UserContext";
const UserProfile=()=>{
    const {name,age }=useUserContext();

return(
    <div>
        <h2>Name:{name}</h2>
        <h2>Age:{age}</h2>
        
        </div>
);
};

export default UserProfile;
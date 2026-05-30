import React,{useRef } from "react";

const Withoutref=()=>{
   const inputRef=useRef(null);


   const handleFocus=()=>{
    console.log("Button Clicked");
    inputRef.current.focus();
   };
   
   console.log("Component re-render");
    return(
        <div>
            <input id="myInput"
             type="text" 
            ref={inputRef}
              />
            <button onClick={handleFocus}>focus input</button></div>
    );
};

export default Withoutref;
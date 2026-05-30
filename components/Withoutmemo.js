import React,{useState,useMemo} from "react";
const Withoutmemo=()=>{
    const [count,setCount]=useState(0);
    console.log("Component re-render");

    const value=useMemo(()=>Math.random(),[]);
    return(
        <div>
            <h2>Count:{count}</h2>
            <h2>random number:{value}</h2>
        <button onClick={()=>setCount(count+1)}>Increment</button>    
            
            </div>
    );
};
export default Withoutmemo;
import React,{ useState, useCallback} from "react";

const Withoutcb=()=>{
    const [count,setCount]=useState(0);

    const increment=useCallback(()=>{
        console.log("Function Execution");
        setCount((prevCount)=>prevCount+1);
    },[]);

    console.log("Component Re-Render");
    return(
        <div>
            <h2>Count:{count}</h2>
            <button onClick={increment}>increment</button>
            
            </div>
    );
};
export default Withoutcb;
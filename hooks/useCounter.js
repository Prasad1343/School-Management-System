import { useState } from "react";
 
 
 function useCounter(initaiValue=0) {
    const [count,setCount] = useState(initaiValue);


    const increment =() => setCount(count +1);
    const decrement =() => setCount(count -1);
    const reset =() => setCount(0);

    return {count,increment,decrement,reset}
      
 }
 
 export default useCounter
 
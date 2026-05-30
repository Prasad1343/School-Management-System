import React, {use, useState} from 'react'

function Counterf() {
    const[count,setCount]=useState(0);
    const increment=()=>{
        setCount(count+1);
    }
  return (
    <div>
        <p>Count:{count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  )
}

export default Counterf
import React, {useRef,useEffect} from 'react'

function Cref2() {
    const inputRef=useRef(null);

    useEffect(()=>{
        if(inputRef.current){
            inputRef.current.focus();
        } 
    },[]);

    const handleClick=()=>{
        if(inputRef.current){
         inputRef.current.focus();
        alert("Your Name is:" + inputRef.current.value);
        }
    }
  return (
    <div>
    <input ref={inputRef} type="text" placeholder="type your name"/>
    <button onClick={handleClick}>Focus & show text..</button>
    </div>
  )
}

export default Cref2



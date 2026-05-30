import React from 'react';

function Propfunction(props){
return(
    <div>
        <h1>Hello {props.name}</h1>
        <p>your age is {props.age}</p>
        <p> your city is {props.city}</p>
        <p>your Qualification is {props.Qualification}</p>
    </div>
);
}
export default Propfunction;
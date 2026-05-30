import React,{useReducer} from "react";

const initialstate={count:0};
function Reducer(state,action){
    switch(action.type){
        case "increment":
        return {count:state.count+1};
        case "decrement":
            return {count:state.count-1};
            case "reset":
                return initialstate;
                default:
                    return state;

    }
}
export default function Counter(){
    const[state,dispatch]=useReducer(Reducer,initialstate);

    return(
        <div>
            <p>Count:{state.count}</p>
            <button onClick={()=>dispatch({type:"increment"})}>increment</button>
            <button onClick={()=>dispatch({type:"decrement"})}>Decrement</button>
            <button onClick={()=>dispatch({type:"reset"})}>Reset</button>
            </div>
    );
}
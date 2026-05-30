import React from "react";
function Propsstyle(props)
{
    return(
        <div>
            <button style={{backgroundColor:props.color,fontSize:props.size}}>{props.lable}</button>
            </div>
    );
}
export default Propsstyle;
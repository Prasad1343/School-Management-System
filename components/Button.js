import React from "react";
function Button(props)
{
    return(
        <div>
            <button onClick={props.onClick}>{props.lable || 'Click Me'}</button>
            </div>
    );
}
export default Button;
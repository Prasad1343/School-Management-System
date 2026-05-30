import React from "react";
function Layout(props)
{
    return(
        <div style={{padding:'20px',border:'3px solid #ccc'}}>
            <h1>Layout components</h1>
            {props.childern}
            
            </div>


    );
}
export default Layout;
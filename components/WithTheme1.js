import React from 'react';
const WithTheme1=(WrappedComponent)=>{
    return({theme,...props})=>(
        <div style={{
            backgroundColor:theme==="dark"?"#333":"#fff",
            color:theme==="dark"?"#fff":"#000",
            padding:"20px",
            textAlign:"Center",
            minHeight:"100vh",
        }}>
            <WrappedComponent {...props}/>
        </div>
        );
};
export default WithTheme1;
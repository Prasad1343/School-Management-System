import React from 'react'

const withColor = (WrappedComponent,color) => {
  return (props)=>(
    <div style={{color:color}}>
      <WrappedComponent {...props}/>
    </div>
  );
};

export default withColor
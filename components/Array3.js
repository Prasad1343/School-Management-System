import React from 'react'

function Array3() {
    const number=[1,2,3];
    const squareroot=number.map((num)=>num*num);
    console.log(squareroot);
  return (
    <div>
      {squareroot}
    </div>
  )
}

export default Array3

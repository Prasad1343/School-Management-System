import React from 'react'

function Array4() {
    const number=[1,2,3,4];
    const even=number.filter((num)=>num%4===0).map((num)=>num*num);
  return (
    <div>
      {even}
    </div>
  )
}

export default Array4

const number=[1]
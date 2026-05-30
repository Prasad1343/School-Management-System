import React from 'react'

function Array2() {
    const words=["Hello","WORLD"];
    const upper=words.map((newname)=>newname.toUpperCase());
  return (
    <div>
      {upper}
    </div>
  )
}

export default Array2

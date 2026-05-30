import React from 'react'
import Array8 from './Array8'
 

function Array7() {
    const students=[
        {
        id:1,
        sname:'Mohan',
        age:21,
        dept:'BCA'
        },
        {
            id:2,
            sname:'Kunal',
            age:22,
            dept:'BCOM'
            },
            {
                id:3,
                sname:'Ranjit',
                age:21,
                dept:'BA'
                },
                {
                    id:4,
                    sname:'Omkar',
                    age:22,
                    dept:'BESC'
                    },
    ]
    const studlist=students.map((stud,index)=>(<Array8 key={index} studsend={stud}/>));
  return (
    <div>
      {studlist}
    </div>
  )
}

export default Array7
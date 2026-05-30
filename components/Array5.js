import React from 'react'
import Array6 from './Array6'

function Array5() {
    const students=[
        {
        id:1,
        sname:'Yash',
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
    const studlist=students.map(stud=><Array6 studsend={stud}/>)
  return (
    <div>
      {studlist}
    </div>
  )
}

export default Array5
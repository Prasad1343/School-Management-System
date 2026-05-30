import React from 'react'
import ReactDom from 'react-dom'
import './Demo.css';

function Portaldemo({onClose}) {

  return ReactDom.createPortal (

    <div style={{background:"pink",padding:"40px",position:"fixed",top:"20px",left:"20px"}}>
      
      <h2 className='heading'>Small Portal</h2>
      <p className='prasad2'>This is a modal using react</p>

      <button onClick={onClose}>Close Modal</button>

    </div>,
    document.getElementById("Portal")
  )
}

export default Portaldemo

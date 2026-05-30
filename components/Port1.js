import React from "react";
import reactDom from 'react-dom'

function Port1() {
    return reactDom.createPortal(

        <h1> Hello </h1>,
        document.getElementById('Portal')
    )
}
export default Port1
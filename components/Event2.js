import React, { Component } from "react";
 export class Event2 extends Component {
    handleClick=()=>{
        console.log("Button Clicked...!");
    }


render() {
    return (
        <div>
             
            <button onClick={this.handleClick.bind(this)}>EVENT 2 Click Me</button>
            </div>
            
            
    );
}
 }
export default Event2;
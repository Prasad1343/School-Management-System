import React, { Component } from "react";
 export class Event extends Component{
    handleClick(){
        console.log("Button Clicked");
    }


render() {
    return (
        <div>
            <h1>Event Handling</h1>
            <button onClick={this.handleClick.bind(this)}>EVENT  Click Me</button>
            </div>
            
            
    )
}
}
export default Event;
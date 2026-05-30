import React, { Component } from "react";
  class Event1 extends Component{
    handleClick(){
        console.log("Button Clicked");
    }
 
    render() {
    return (
        <div>
            <h1>Event Handling</h1>
            <button onClick={this.handleClick.bind(this)}>EVENT 1 Click Me</button>
            </div>
            
            
    )
};
}
export default Event1;
import React, { Component } from "react";
//click handle in return with arrow function and paramenter
export class Event4 extends Component {
    handleClick(id)
    {
        console.log("Clicked accept parameter:",id);
    }
    render() {
        return (
            <div>
                <button onClick={()=>this.handleClick(1)}>EVENT4 Click</button>
                </div>
        )
    }
}
export default Event4;
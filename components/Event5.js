import React, { Component } from "react";
// binding methode in constructor
export class Event5 extends Component {
    constructor(props) {
        super(props)
        this.ClickHandle=this.ClickHandle.bind(this);
    }
    ClickHandle(){
        console.log("Button Click");
    }
    render() {
        return (
            <div>
                <button onClick={this.ClickHandle}>Click ME Event5</button>
                
                </div>
        )
    }

}
    export default Event5;
import React,{ Component} from "react";
//Event Hadling in return use allow function
export class Event3 extends Component {
    handleClick()
    {
        console.log("Clicked");
    }
    render() {
        return(
            <div>
                <button onClick={()=>this.handleClick()}>EVENT3 Click</button>
                </div>
        )
    }
}
export default Event3;
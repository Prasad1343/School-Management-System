import React,{ Component} from "react";
export class Counter extends Component{
    constructor(props){
        super(props);
        this.state={count:0};
    }
    increment=()=>{
        this.setState({count:this.state.count + 1});
    };
    decrement=()=>{
        this.setState({count:this.state.count - 1});
    };
    render(){
        return (
            <div>
                <p>count:{this.state.count}</p>
                <button onClick={this.increment}>increment</button>
                <button onClick={this.decrement}>Decrement</button>
                
                </div>
        )
    }
}
export default Counter;
import React, { Component } from 'react'

 class CounterC extends Component {
 constructor(props) {
   super(props)
 
   this.state = {//step 1
      count:0//step 2 initilization
   }
 }
 incrementCount=()=>
 {
    this.setState({//step3
        count:this.state.count + 1

    })
 }
    render() {
    return (
      <div>
        <p>Count{this.state.count}</p>
        <button onClick={this.incrementCount}>Increment</button>
      </div>
    )
  }
}

export default CounterC
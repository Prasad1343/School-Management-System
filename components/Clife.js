import React, { Component } from 'react'

export class Clife extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         count:0
      }
    };
    increment=()=>{
        this.setState({
            count:this.state.count + 1 
        })
    };

    static getDerivedStateFromProps(props,state){
        return null;//no state changes
    }
    componentDidMount(){
        console.log("Component Mounted");
    }

    shouldComponentUpdate(nextProps,nextState){
    return true;//Allow re-renderring or not
    }
    getSnapshotBeforeUpdate(prevProps,prevState){
        return null;//no special sanshot
    }
    componentDidUpdate(prevProps,prevState){
        console.log("Component Updated..");
    }

    componentWillUnmount(){
        console.log("Componenet will be unmount or removed");
    }
  render() {
    return (
      <div>
        <p>Count:{this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    )
  }
}

export default Clife

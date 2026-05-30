import React, { Component } from 'react'
import Rcomponents from './Rcomponents';
import Pcomponents from './Pcomponents';

 class Child extends Component {
    constructor(props) {
      super(props)
    
      this.state = {name:"Amit"}
         
      }
      componentDidMount(){
        setInterval(() => {
            this.setState({name:"Ajit"});
        
      },2000);
    }
    
  render() {
    return (
      <div>
        <Rcomponents name={this.state.name}/>
        <Pcomponents name={this.state.name}/>
      </div>
    )
  }
}

export default Child

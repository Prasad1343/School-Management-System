import React, { Component } from 'react'

 class Cref1 extends Component {
    constructor(props) {
      super(props)
    
         
      this.inputRef=React.createRef();
    }
    componentDidMount(){
        if(this.inputRef.current){
            this.inputRef.current.focus();
        }
    };

    handleClick=()=>{
        if(this.inputRef.current){
            this.inputRef.current.focus();
            alert("Your Name is:"+this.inputRef.current.value);
        }
    };
    
    
  render() {
    return (
      <div>
        <input ref={this.inputRef} type="text" placeholder="type your name"/>
        <button onClick={this.handleClick}>Focus & show text..</button>
      </div>
    )
  }
}

export default Cref1

import React, { Component } from 'react'

  class Rcomponents extends Component {
  render() {
    console.log("Components Rendered");
    return (
      <div>
        <h2>Name in Regular Component:{this.props.name}</h2>
      </div>
    )
  }
}

export default Rcomponents

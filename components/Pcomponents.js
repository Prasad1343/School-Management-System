import React, { Pcomponent } from 'react'

  class Pcomponents extends Pcomponent {
  render() {
    console.log("Pure components rereder");
    return (
      <div>
          <h2>Name in Pure Component:{this.props.name}</h2>
      </div>
    )
  }
}

export default Pcomponents

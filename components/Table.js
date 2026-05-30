 import React, { Component } from 'react'
 
 export class Table extends Component {
    constructor(props) {
        super(props)
        this.state ={
            demoname:'',
            feedback:'', 
             topic:'',

        };
    }
    handlename=(event)=>
    {
        this.setState({
            demoname:event.target.value
        });

    };
    handlefeedback=(event)=>
        {
            this.setState({
               feedback:event.target.value
            });
    
        };
        handlesubject=(event)=>
            {
                this.setState({
                   topic:event.target.value
                });
        
            };
            handlesubmit=(event)=>
                {alert(`${this.state.demoname}${this.state.feedback}${this.state.topic}`)
        }

   render() {
     return ( 
        <form onSubmit={this.handlesubmit}>
            <div>
<label>Enter Your Name:</label>
<input type="text" value={this.state.demoname}onChange={this.handlename}/> 
</div>

<div>
<label>Feedback:</label>
<textarea value={this.state.feedback}onChange={this.handlefeedback}></textarea>
            </div>

        <div>
            <label>Select Subject:</label>
            <select value={this.state.topic}onChange={this.handlesubject}>
                <option value="PHP">PHP</option>
                <option value="REACT">REACT</option>
                <option value="DBMS">DBMS</option>
                <option value="C">C</option>
                </select> 
                </div>
<button type="submit">SUBMIT</button>
           

        </form>
       
     )
   }
 }
 
 export default Table
 
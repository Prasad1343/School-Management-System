import React, { Component } from 'react'

 class Form2 extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         Username:'',
         comments:'',
         subject:'PHP',
         gender:'',
         agree:'',
         formresult:'',
      };
    }
    
    handleUsername=(event)=>{this.setState({ Username:event.target.value});
};

handlecomments=(event)=>{ this.setState({comments:event.target.value});
};

handlesubject=(event)=>{ this.setState({subject:event.target.value});
};

handlegender=(event)=>{ this.setState({gender:event.target.value});
};

handleagree=(event)=>{ this.setState({agree:event.target.checked});
};

handlesubmit=(event)=>{
   const result=`
       Username:${this.state.Username} 
         comments:${this.state.comments} 
       subeject:${this.state.subject} 
       gender:${this.state.gender} 
       agree:${this.state.agree?'Yes':'No'} 
        `;
        this.setState({
            formresult:result
        });
        event.preventDefault();
 };
 

 
  render() {
    return (
        <div>
      <form onSubmit={this.handlesubmit}>
<div>
<label>Enter Your Name:</label>
<input type="text" value={this.state.Username}onChange={this.handleUsername}/> 
</div>

<div>
<label>comments</label>
<textarea value={this.state.comments}onChange={this.handlecomments}/> 
</div>

<div>
<label>Subjects</label>
<select value={this.state.subject}onChange={this.handlesubject}> 
 <option value="PHP">PHP</option>
 <option value="React">React</option>
 <option value="Java">Java</option>
 <option value="CPP">CPP</option>
 </select>
</div>

<div>
<label>Gender</label>
<input type="radio" value="male" checked={this.state.gender==='male'} onChange={this.handlegender}/><label>Male</label>
<input type="radio" value="female" checked={this.state.gender==='female'} onChange={this.handlegender}/><label>Female</label>

</div>

<div>
<label>I Agree</label>
<input type="checkbox" checked={this.state.subscribe} onChange={this.handleagree}/>
</div>

<div>
<button type="submit">SUBMIT</button>
</div>

      </form>


      {this.state.formresult&&(
        <div>
            <h2>Form Submission Result</h2>
{this.state.formresult}
        </div>
      )}
      </div>
    );
  }
}
 

export default Form2

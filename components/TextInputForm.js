import React,{useState} from 'react'

function TextInputForm() {
   const[username,setUsername] =useState();
   const[error,setError] =useState('');

    const handleChange=(e)=>{
        setUsername(e.target.value);
    }
const handleSubmit=(e)=>{
    e.preventDefault();
    if(username.trim()==='')

    {
        setError('username is Reuired');
    }else if(setUsername.length < 3)


{
    setError('username must be at least 3 chatacter');
}
else{
    setError('');
    alert("From Submited Successfully");
}
};

  return (
    <div>
  <from onSubmit={handleSubmit}>
    <lable>
        Username:
        <input type="text" value={username} onChange={handleChange}/> 
        </lable>
        <p style={{color:'red'}}>{error}</p>
        <button type="submit">Submit</button>
    </from>    
    </div>
  )
}

export default TextInputForm

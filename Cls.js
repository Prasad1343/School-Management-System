import React,{Component} from "react";
class Friut extends Component
{
    constructor(props){
        super(props);
        this.state={

            Season:"Summer",
            Fruitname:"Mango",
            Color:"Yellow",
            Month:"May"
        };
    }
    ChangeColor=()=>{
        this.setState({
            Season:"Winter",
            Fruitname:"Apple",
            Color:"Red",
            Month:"December"});

    }


    ChangeFruit=()=>{
        this.setState({
            Season:"Rainy",
            Fruitname:"Graps",
            Color:"Green",
            Month:"July"});

    }
 
render(){
    return(
    <div>
        <h1>My Fruit Name is:{this.state.Fruitname}</h1>
        <h2>Available in season:{this.state.Season}</h2>
        <h3>The Fruit Color is:{this.state.Color}</h3>
        <h4>Available in Month:{this.state.Month}</h4>  
       

        <button type="button" onDoubleClick={this.ChangeColor}>Change For Winter</button><br></br>
        <button type="button" onDoubleClick={this.ChangeFruit}>Change For Fruit</button><br></br>
        </div>
        )

}
}
export default Friut;
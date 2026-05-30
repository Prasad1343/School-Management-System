import React from "react";
const Practiceconst=(props)=>{
    return(
        <div>
             <table height="300px" width="600px" border="3px" align="center" bgcolor="pink">
                <tr>
                    <td height="200px" width="200px"><img src="images/8.jpg"></img> {props.images}</td>
                    <td height="200px" width="200px">Price: {props.price}<br></br>
                    Discount: {props.Discount}<br></br>
                    Sale: {props.Sale}
                    </td>
                    <td height="200px" width="200px">Discreption: {props.Discreption}</td>
                    </tr>

                    
            </table>
            </div>

    );
}
export default Practiceconst;
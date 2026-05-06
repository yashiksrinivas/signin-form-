
import React, { useState } from "react";


function App() {

   const [email,setEmail]=useState("")
   const [password,setPassword]=useState("")

   const handelSubmit=(e)=>{
    e.preventDefault() 

    if(email.trim===""|| password.trim()===""){
      console.log("input fields cannot be empty")

    }
    console.log(email,password)
   }
  return (
    
    <div  style={{justifyContent:"center",display:"flex",marginTop:"30%"}}> 

   <div style={{width:"30%",height:"30%",border:"solid black"}}>
      <form onSubmit={handelSubmit}>

        <input type="email" value={email} onChange={e=>setEmail(e.target.value)}/><br/>

        <input type="password" value={password} onChange={e=>setPassword(e.target.value)}/> <br/>

        <input type="submit"/> 
      </form>

      <a href="">sign in</a> 
     
     <div>

      <a href="">vfgrtuhg</a>
     </div>

    </div>

    </div>
  );
}

export default App;


/*import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";

function App() {
  return (
    <Router>
      <nav>
        <Link to="/signup">Signup</Link>
        <Link to="/signin">Signin</Link>
      </nav>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />
      </Routes>
    </Router>
  );
}
*/
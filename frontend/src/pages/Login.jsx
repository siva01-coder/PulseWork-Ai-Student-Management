import { useState } from "react";
import { Button } from "@base-ui/react/button";
import {loginStudent} from "../services/StudentApi"
function Login(){
  const [email, SetEmail]=useState("");
  const[password,setPassword]=useState("");
  const handleLogin=async(e)=>{
    e.preventDefault();
    try{
      const response = await loginStudent({
        email:email,
        password:password
      });
      alert(response.message);
    }
    catch(error){
      alert(error.response?.data?.message || error.message);
    }
  };

return(
  <form onSubmit={handleLogin}>
    <h2>Student Login</h2>
    <input
      type="email"
      placeholder="Enter Email"
      value={email}
      onChange={(e)=>SetEmail(e.target.value)}
      />
      <input
      type="password"
      placeholder="Enter Password"
      value={password}
      onChange={(e)=>setPassword(e.target.value)}
      />
      <Button type ="submit">Login</Button>
  </form>
)
}
export default Login
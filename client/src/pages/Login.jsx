import axios from "axios";
import { useState } from "react";

function Login(){

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = async (e)=>{
    e.preventDefault();

    try{

      const res = await axios.post(
        "http://localhost:5000/api/users/login",
        { email, password }
      );

      alert(res.data.message);

    }catch(error){
      console.log(error);
      alert("Login failed");
    }
  };

  return (
  <div className="page-container">
    <div className="form-container">
      <h2>Login</h2>

      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />

      <button className="login-btn" onClick={handleLogin}>Login</button>
    </div>
  </div>
);
}

export default Login;
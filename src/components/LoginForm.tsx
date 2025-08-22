import axios from "axios";
import { useContext, useState } from "react";
import { AuthContext, type IAuthContext, type JWTData } from "../App";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import "../css/Login.css";

function LoginForm() {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const { setAuthState } = useContext<IAuthContext>(AuthContext);
  const navigate = useNavigate();

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const finalData = { email, password };

    axios
      .post("http://localhost:3000/users/login", finalData)
      .then((response) => {
        const token = response.data.accessToken;
        localStorage.setItem("accessToken", token);

        // ✅ Decode role from token and set auth state
        const { role }: JWTData = jwtDecode(token);
        setAuthState({
          isAuth: true,
          role,
        });

        alert("User logged in successfully!");
        navigate("/"); 
      })
      .catch((error) => {
        console.log("error => ", error);
        const errors = error?.response?.data?.message || "An error occurred";
        alert(errors);
      });
  };

  return (
    <div className="container">
      
      
      <form className="sign" onSubmit={handleSubmit}>
          <h1>Login to Continue</h1>
          <label htmlFor="email">Email</label>
          
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={email}
            onChange={handleEmailChange}
          />
        
          <label htmlFor="password">Password</label>
          
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={password}
            onChange={handlePasswordChange}
          />

        <button className="btn" type="submit">Login</button>
      </form>
    </div>
  );
}

export default LoginForm;

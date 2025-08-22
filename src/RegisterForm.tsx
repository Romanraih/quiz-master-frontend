import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function RegisterForm(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState(""); 
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handelNameChange = (e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value);
    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value);
    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value);
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        
        const finalData = {
            name,
            email,
            password
        }
        axios.post("http://localhost:3000/users/create", finalData).then((response) => {alert("User registered successfully!"); navigate("/login");})
        .catch((error) => {
                const errors = error?.response?.data?.errors || "An error occurred.";
                alert(errors);
            });
        
    };

    

    return <div className="container">
        <form className="sign" onSubmit={handleSubmit}>
        <h1>Register Form</h1>
       
            <label htmlFor="name">Name  </label>
            <input 
                type="text" 
                placeholder="Name" 
                value={name} 
                onChange={handelNameChange} 
            />
        
            <label htmlFor="password">Email  </label>
            <input 
                type="email" 
                placeholder="Email" 
                value={email} 
                onChange={handleEmailChange} 
            />
        
            <label htmlFor="password">Password  </label>
            <input 
                type="password" 
                placeholder="Password" 
                value={password} 
                onChange={handlePasswordChange} 
            />
        
        <button className="btn" type="submit">Register</button>
        </form>
       
    </div>;
}
export default RegisterForm
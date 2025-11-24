import {FormEvent, useState} from "react"
import { useNavigate,Link } from "react-router-dom"
import "./LoginScreen.css";

const RegisterScreen: React.FC=()=>{
const [username,setUsername]=useState("");
const [password,setPassword]=useState("");
const [confirmPassword,setConfirmPassword]=useState("");
const [error,setError]=useState("");
const [loading,setLoading]=useState(false);
const navigate=useNavigate();

const handleSubmit=async(e: React.FormEvent)=>{
    e.preventDefault();
    setError("");

    if(password!==confirmPassword){   //means STRICT INEQUALITY
        setError("Passwords do not match!");
        return;
    }

    setLoading(true);
    try{
        const response=await fetch("http://localhost:8080/api/auth/register",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({username,password})
        });
        if(!response.ok){
            const text=await response.text();
            throw new Error(text || "Registration failed!");
        }
        alert(`Account created successfully.You can now log in.`);
        navigate("/");


    }catch(err:any){
        setError(err.message || "Something went wrong!")

    }finally{
        setLoading(false);
    }
};

return (

    <div className="login-container">
        <form className="login-card" onSubmit={handleSubmit}>
            <h2>Create Account</h2>


            <div className="form-group">
                <label>Username</label>
                <input
                type="text"
                value={username}
                onChange={(e)=>setUsername(e.target.value)}
                required
                />
            </div>

            <div className="form-group">
                <label>Password</label>
                <input
                type="password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                required
                />
            </div>

            {error && <div className="error">{error}</div>}
            <button type="submit" disabled={loading}>{loading ? "Creating account...":"Sign up"}</button>
            <p style={{marginTop:12,fontSize:14}}>

            </p>
        </form>
    </div>

);

};

export default RegisterScreen;


import { useState } from "react";
import { ShieldCheck, Eye, EyeOff } from "lucide-react";
import "./login.css";

//login func
function Login({onLogin, onShowRegister}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  //deals with the login form
  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");

    try{
      //send login dets to backend
      const response = await fetch("http://localhost:8080/api/login", {
        method: "POST",
        headers: {"Content-Type": "application/json",},
        credentials:"include",
        body: JSON.stringify({
        email:email,
        password:password,
        }),
      });

      //read backend response
      const data = await response.json();

      //check login success
      if(response.ok){
        onLogin();
      }else{
        setError(data.message || "Invalid email or password");
      }

    } catch(error){
      //handle issues connecting to backend
      setError("Unable to connect to server.");
    }


  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <ShieldCheck size={42} />
          <h1>ProteccPassword</h1>
          <p>Your passwords. Your security.</p>
        </div>

        <div className="login-heading">
          <h2>Welcome Back</h2>
          <p>Log in to access your password vault.</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="login-field">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="password">Password</label>
            <div className="login-password-input">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>
          

          {error && <p className="login-error"> {error}</p>}
          <button type="submit" className="login-button">
            Log In
          </button>
        </form>


        <p className="register-prompt">
          Don't have an account?{" "} 

          <button type = "button" onClick={onShowRegister}>
            Register
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;
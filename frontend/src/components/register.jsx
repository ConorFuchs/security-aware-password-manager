import { useState } from "react";
import { ShieldCheck, Eye, EyeOff } from "lucide-react";
import "./register.css";

//register func
function Register({ onRegister, onBackToLogin }) {
    //stores values
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  //handles the registration form
  const handleRegister = (event) => {
    event.preventDefault();

    //check if passwords match
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
    onRegister();
  };

  return (
    <div className="register-page">
      <div className="register-card">

        <div className="register-brand">
          <ShieldCheck size={42} />
          <h1>ProteccPassword</h1>
          <p>Your passwords. Your security.</p>
        </div>

        <div className="register-heading">
          <h2>Create Account</h2>
          <p>Set up your account to get started.</p>
        </div>

        <form onSubmit={handleRegister}>

          <div className="register-field">
            <label htmlFor="register-email">Email Address</label>
            <input
              id="register-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="register-field">
            <label htmlFor="register-password">Password</label>
            <div className="register-password-input">
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                placeholder="Create your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
                {/*pass visibility*/}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          <div className="register-field">
            <label htmlFor="confirm-password">Confirm Password</label>
            <input
              id="confirm-password"
              type={showPassword ? "text" : "password"}
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />
          </div>

          {error && <p className="register-error">{error}</p>}

          <button type="submit" className="register-button">
            Create Account
          </button>
        </form>

        <p className="login-prompt">
          Already have an account?{" "}
          <button type="button" onClick={onBackToLogin}>
            Log In
          </button>
        </p>

      </div>
    </div>
  );
}

export default Register;
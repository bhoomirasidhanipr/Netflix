import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }

    localStorage.setItem("username", email.split("@")[0]);
    localStorage.setItem("email", email);
    navigate("/home");
  };

  return (
    <div className="login-page">
      <div className="login-overlay"></div>
      <div className="login-content">
        <header className="login-header">
          <div className="brand">NETFLIX</div>
        </header>

        <form className="login-form" onSubmit={handleSubmit}>
          <h1>Sign In</h1>

          <input
            type="email"
            placeholder="Email or phone number"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Sign In</button>

          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>
            <button type="button" className="help-link">Need help?</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
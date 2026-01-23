import React, { useState } from "react";
import "./Login.css";
import Signup from "./Signup";

function Login({ onClose }) {
  const [showSignup, setShowSignup] = useState(false);

  return (
    <div className="login-overlay">
      <div className="form">
        <button className="close-btn" onClick={onClose}>✖</button>

        {!showSignup ? (
          <>
            <h3>Login</h3>

            <div>
              New to Tech-Shop ?
              <span className="account" onClick={() => setShowSignup(true)}>
                {" "}Create an account
              </span>
            </div>

            <div className="inputs">
              <input type="email" placeholder="Email" /><br />
              <input type="password" placeholder="Password" /><br />
              <button>Login</button>
            </div>

            <div className="divider">
              <span>Login with</span>
            </div>

            <div className="social-links">
              <button className="Facebook">Facebook</button>
              <button className="Google">Google</button>
              <button className="Twitter">Twitter</button>
            </div>
            
          </>
        ) : (
          <Signup onLogin={() => setShowSignup(false)} />
        )}
      </div>
    </div>
  );
}

export default Login;

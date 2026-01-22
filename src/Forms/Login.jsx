import React from 'react';
import './Login.css';

const Login = () => {
  return (
    <div className="login-container">
      <div className="login-box">
        <button className="close-icon">✕</button>
        
        <header className="login-header">
          <h1>Login</h1>
          <p>New to Tech-Shop ? <a href="#signup">Create an account</a></p>
        </header>

        <form className="login-form">
          <input type="email" placeholder="Email" className="form-input" />
          <input type="password" placeholder="Password" className="form-input" />
          <button type="submit" className="btn-main-login">Login</button>
        </form>

        <div className="divider">
          <span>or login with</span>
        </div>

        <div className="social-login-row">
          <button className="btn-social fb">Facebook</button>
          <button className="btn-social gg">Google</button>
          <button className="btn-social tw">Twitter</button>
        </div>
      </div>
    </div>
  );
};

export default Login;
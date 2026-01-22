import React, { useState } from 'react';
import './Signup.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <button className="close-btn">×</button>
        
        <h2>Signup</h2>
        <p className="login-link">
          Already have an account? <a href="/login">Login</a>
        </p>

        <form>
          <input 
            type="text" name="username" placeholder="Username" 
            onChange={handleChange} 
          />
          <input 
            type="email" name="email" placeholder="Email" 
            onChange={handleChange} 
          />
          <input 
            type="password" name="password" placeholder="Password" 
            onChange={handleChange} 
          />
          <input 
            type="password" name="confirmPassword" placeholder="Confirm Password" 
            onChange={handleChange} 
          />
          
          <button type="submit" className="signup-btn">Signup</button>
        </form>

        <div className="divider">
          <span>or login with</span>
        </div>

        <div className="social-buttons">
          <button className="social-btn fb">Facebook</button>
          <button className="social-btn google">Google</button>
          <button className="social-btn twitter">Twitter</button>
        </div>
      </div>
    </div>
  );
};

export default Signup;
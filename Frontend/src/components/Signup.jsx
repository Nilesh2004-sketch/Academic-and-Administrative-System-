import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import './Signup.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '', email: '', username: '',
    password: '', confirmPassword: '', role: 'Student',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agree, setAgree] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { fullName, email, username, password, confirmPassword, role } = formData;

    if (!agree) { toast.error('You must agree to the terms before continuing.'); return; }
    if (!fullName || !email || !username || !password || !confirmPassword) { toast.error('Please fill all fields'); return; }
    if (password.length < 6) { toast.error('Password must be at least 6 characters long!'); return; }
    if (password !== confirmPassword) { toast.error('Passwords do not match!'); return; }

    let users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.some((u) => u.username === username)) { toast.error('Username already exists!'); return; }
    if (users.some((u) => u.email === email)) { toast.error('Email is already registered!'); return; }

    users.push({ fullName, email, username, password, role });
    localStorage.setItem('users', JSON.stringify(users));
    toast.success('Signup successful! Redirecting to login...');
    setTimeout(() => navigate('/login'), 1800);
  };

  return (
    <div className="signup-page">
      <ToastContainer position="top-right" autoClose={2000} />
      <div className="su-bg-overlay"></div>

      <div className="su-container">
        {/* Left: Branding */}
        <div className="su-left">
          <div className="su-brand">
            <div className="su-icon">🚀</div>
            <h1>Join the System</h1>
            <p>Academic & Administrative System</p>
            <div className="su-features">
              <div className="su-feature-item">🎓 Students — Track grades & attendance</div>
              <div className="su-feature-item">👨‍🏫 Faculty — Manage your students</div>
              <div className="su-feature-item">📊 Real-time academic data</div>
              <div className="su-feature-item">🔔 Instant updates & notifications</div>
            </div>
          </div>
          <div className="su-back-link" onClick={() => navigate('/login')}>
            ← Already have an account? Login
          </div>
        </div>

        {/* Right: Form */}
        <div className="su-right">
          <div className="su-form-box">
            <div className="su-form-header">
              <div className="su-avatar">
                {formData.role === 'Faculty' ? '👨‍🏫' : '🎓'}
              </div>
              <h2>Create Account</h2>
              <p>Register as {formData.role}</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="su-input-group">
                <label>Full Name</label>
                <input type="text" name="fullName" placeholder="Enter your full name"
                  value={formData.fullName} onChange={handleChange} required />
              </div>

              <div className="su-input-group">
                <label>Email Address</label>
                <input type="email" name="email" placeholder="Enter your email"
                  value={formData.email} onChange={handleChange} required />
              </div>

              <div className="su-input-group">
                <label>Username</label>
                <input type="text" name="username" placeholder="Choose a username"
                  value={formData.username} onChange={handleChange} required autoComplete="off" />
              </div>

              <div className="su-input-group">
                <label>Password</label>
                <div className="su-password-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password" placeholder="Min. 6 characters"
                    value={formData.password} onChange={handleChange} required
                  />
                  <span className="su-eye" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <AiOutlineEye /> : <AiOutlineEyeInvisible />}
                  </span>
                </div>
              </div>

              <div className="su-input-group">
                <label>Confirm Password</label>
                <div className="su-password-wrapper">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword" placeholder="Re-enter password"
                    value={formData.confirmPassword} onChange={handleChange} required
                  />
                  <span className="su-eye" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? <AiOutlineEye /> : <AiOutlineEyeInvisible />}
                  </span>
                </div>
              </div>

              <div className="su-input-group">
                <label>Register As</label>
                <select name="role" value={formData.role} onChange={handleChange}>
                  <option value="Student">🎓 Student</option>
                  <option value="Faculty">👨‍🏫 Faculty</option>
                </select>
              </div>

              <div className="su-terms">
                <input type="checkbox" id="agree" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                <label htmlFor="agree">
                  I agree to the <span className="su-highlight">Terms of Use</span> & <span className="su-highlight">Privacy Policy</span> and I am above 18 years old.
                </label>
              </div>

              <button type="submit" className="su-btn">
                <span>✨ Create Account</span>
              </button>

              <div className="su-login-link" onClick={() => navigate('/login')}>
                Already have an account? <span>Login here</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;

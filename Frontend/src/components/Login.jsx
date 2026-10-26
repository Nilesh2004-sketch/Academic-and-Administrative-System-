import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({ username: '', password: '', role: 'Student' });
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const { username, password, role } = formData;

    if (!agreeTerms) {
      toast.error('Please agree to the Terms of Use & Privacy Policy.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const matchedUser = users.find(
      (user) =>
        (user.username === username || user.email === username) &&
        user.password === password &&
        user.role === role
    );

    if (!matchedUser) {
      toast.error('Invalid username/email, password, or role!');
      return;
    }

    localStorage.setItem('loggedInUser', JSON.stringify(matchedUser));
    if (role === 'Faculty') {
      localStorage.setItem('facultyName', matchedUser.username);
    } else {
      localStorage.setItem('username', matchedUser.username);
    }

    toast.success('Login successful!');
    setTimeout(() => {
      if (role === 'Faculty') navigate('/faculty-dashboard');
      else navigate('/student-dashboard');
    }, 1200);
  };

  return (
    <div className="login-page">
      <ToastContainer position="top-right" autoClose={2000} />
      <div className="ln-bg-overlay"></div>

      <div className="ln-container">
        {/* Left: Branding */}
        <div className="ln-left">
          <div className="ln-brand">
            <div className="ln-icon">🎓</div>
            <h1>Student & Faculty Portal</h1>
            <p>Academic & Administrative System</p>
            <div className="ln-features">
              <div className="ln-feature-item">📊 Track your academic progress</div>
              <div className="ln-feature-item">🗒️ View attendance records</div>
              <div className="ln-feature-item">📝 Check exam schedules</div>
              <div className="ln-feature-item">🔔 Get instant notifications</div>
            </div>
          </div>
          <div className="ln-bottom-links">
            <span className="ln-link" onClick={() => navigate('/signup')}>
              ✨ New here? Sign up now →
            </span>
            <span className="ln-link admin-link" onClick={() => navigate('/admin-login')}>
              🛡️ Admin? Login here →
            </span>
          </div>
        </div>

        {/* Right: Form */}
        <div className="ln-right">
          <div className="ln-form-box">
            <div className="ln-form-header">
              <div className="ln-avatar">
                {formData.role === 'Faculty' ? '👨‍🏫' : '👤'}
              </div>
              <h2>Welcome Back</h2>
              <p>Sign in to your account</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="ln-input-group">
                <label>Username or Email</label>
                <input
                  type="text"
                  name="username"
                  placeholder="Enter your username or email"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  autoComplete="off"
                />
              </div>

              <div className="ln-input-group">
                <label>Password</label>
                <div className="ln-password-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <span className="ln-eye" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <AiOutlineEye /> : <AiOutlineEyeInvisible />}
                  </span>
                </div>
              </div>

              <div className="ln-input-group">
                <label>Role</label>
                <select name="role" value={formData.role} onChange={handleChange}>
                  <option value="Student">🎓 Student</option>
                  <option value="Faculty">👨‍🏫 Faculty</option>
                </select>
              </div>

              <div className="ln-terms">
                <input
                  type="checkbox"
                  id="agreeTerms"
                  checked={agreeTerms}
                  onChange={() => setAgreeTerms(!agreeTerms)}
                />
                <label htmlFor="agreeTerms">
                  I agree to the <span className="ln-highlight">Terms of Use</span> & <span className="ln-highlight">Privacy Policy</span>
                </label>
              </div>

              <button type="submit" className="ln-btn">
                <span>🚀 Login</span>
              </button>

              <div className="ln-forgot" onClick={() => navigate('/forgot-password')}>
                Forgot your password?
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

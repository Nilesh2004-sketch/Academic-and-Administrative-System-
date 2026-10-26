import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import './AdminLogin.css';

const AdminLogin = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { username, password } = formData;
    if (!username || !password) { toast.error('Please fill all fields'); return; }
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/auth/login', { username, password, role: 'Admin' });
      if (res.data.success) {
        const adminUser = { username, role: 'Admin' };
        localStorage.setItem('loggedInUser', JSON.stringify(adminUser));
        localStorage.setItem('adminName', username);
        toast.success('Admin Login Successful!');
        setTimeout(() => navigate('/admin-dashboard'), 1200);
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Invalid Admin credentials!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <ToastContainer position="top-right" autoClose={2000} />
      
      {/* Background particles effect */}
      <div className="al-bg-overlay"></div>
      
      <div className="al-container">
        {/* Left: Branding */}
        <div className="al-left">
          <div className="al-brand">
            <div className="al-shield">🛡️</div>
            <h1>Admin Portal</h1>
            <p>Academic & Administrative System</p>
            <div className="al-features">
              <div className="al-feature-item">✅ Manage Students & Faculty</div>
              <div className="al-feature-item">✅ View Reports & Analytics</div>
              <div className="al-feature-item">✅ Control System Access</div>
              <div className="al-feature-item">✅ Manage Events & Notices</div>
            </div>
          </div>
          <div className="al-back-link" onClick={() => navigate('/')}>
            ← Back to Student/Faculty Login
          </div>
        </div>

        {/* Right: Form */}
        <div className="al-right">
          <div className="al-form-box">
            <div className="al-form-header">
              <div className="al-avatar">👨‍💼</div>
              <h2>Admin Login</h2>
              <p>Restricted Access Only</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="al-input-group">
                <label>Admin Email / Username</label>
                <input
                  type="text"
                  name="username"
                  placeholder="Enter admin email"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  autoComplete="off"
                />
              </div>

              <div className="al-input-group">
                <label>Password</label>
                <div className="al-password-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Enter admin password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <span className="al-eye" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <AiOutlineEye /> : <AiOutlineEyeInvisible />}
                  </span>
                </div>
              </div>

              <button type="submit" className="al-btn" disabled={loading}>
                {loading ? (
                  <span>🔄 Authenticating...</span>
                ) : (
                  <span>🔐 Login as Admin</span>
                )}
              </button>
            </form>

            <div className="al-warning">
              ⚠️ Unauthorized access is strictly prohibited.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;

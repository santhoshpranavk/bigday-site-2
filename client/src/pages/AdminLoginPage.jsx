import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flower2, Lock, User, KeyRound, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminLoginPage = () => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('bigday2026');
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await login(username, password);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed. Please check credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="login-card deckled-card">
        <div className="login-brand-header">
          <div className="logo-badge">
            <Flower2 size={24} color="#FAF6ED" />
          </div>
          <span className="eyebrow" style={{ color: '#B08D57', marginTop: '10px' }}>
            BIGDAY FLORALS PORTAL
          </span>
          <h2>Admin Portal Access</h2>
          <p>Sign in to manage catalog products, monitor orders, and view revenue analytics.</p>
        </div>

        {error && (
          <div className="login-error-alert">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-field">
            <label>
              <User size={14} /> Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. admin"
              required
            />
          </div>

          <div className="form-field">
            <label>
              <Lock size={14} /> Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <div className="demo-credentials-note">
            <KeyRound size={13} color="#B08D57" />
            <span>Initial Seed Credentials: <strong>admin</strong> / <strong>bigday2026</strong></span>
          </div>

          <button type="submit" className="btn-primary login-btn" disabled={submitting}>
            {submitting ? 'Authenticating...' : 'Sign In to Dashboard'}
          </button>
        </form>
      </div>

      <style>{`
        .admin-login-page {
          min-height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          background: var(--color-paper);
        }

        .login-card {
          width: 440px;
          max-width: 100%;
          padding: 40px 32px;
          background: var(--color-paper);
          border: 1px solid var(--color-gold);
        }

        .login-brand-header {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 24px;
        }

        .logo-badge {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: var(--color-green-deep);
          border: 1px solid var(--color-gold);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-brand-header h2 {
          font-size: 26px;
          color: var(--color-green-deep);
          margin: 6px 0 4px;
        }

        .login-brand-header p {
          font-size: 13px;
          color: var(--color-ink-soft);
          line-height: 1.5;
        }

        .login-error-alert {
          background: #FADBD8;
          color: #78281F;
          border: 1px solid #F5B7B1;
          padding: 10px 14px;
          border-radius: 2px;
          font-size: 13px;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 20px;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .form-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-field label {
          font-size: 12px;
          font-weight: 600;
          color: var(--color-ink);
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .form-field input {
          background: var(--color-paper-alt);
          border: 1px solid var(--border-hairline);
          padding: 12px;
          font-family: var(--font-sans);
          font-size: 14px;
          color: var(--color-ink);
          border-radius: 2px;
          outline: none;
          transition: border-color 0.2s ease;
        }

        .form-field input:focus {
          border-color: var(--color-gold);
          background: var(--color-paper);
        }

        .demo-credentials-note {
          background: var(--color-paper-alt);
          border: 1px dashed var(--color-gold);
          padding: 10px 12px;
          font-size: 12px;
          color: var(--color-ink-soft);
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .login-btn {
          width: 100%;
          padding: 14px;
          margin-top: 6px;
        }
      `}</style>
    </div>
  );
};

export default AdminLoginPage;

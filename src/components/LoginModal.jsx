import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function LoginModal({ show, onClose, onSwitchToRegister, onSuccess }) {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!show) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!username.trim() || !password.trim()) {
      setError('请填写用户名和密码');
      return;
    }
    if (login(username.trim(), password)) {
      setUsername('');
      setPassword('');
      onSuccess();
    } else {
      setError('用户名或密码错误');
    }
  };

  return (
    <div className="modal-overlay" style={{ opacity: 1, visibility: 'visible' }} onClick={(e) => {
      if (e.target === e.currentTarget) onClose();
    }}>
      <div className="modal">
        <div className="modal-header">
          <h2>登录</h2>
          <button className="btn-close" onClick={onClose}>&times;</button>
        </div>
        <form className="sell-form" onSubmit={handleSubmit}>
          {error && <p style={{ color: 'var(--primary)', fontSize: 14, marginBottom: 12 }}>{error}</p>}
          <div className="form-group">
            <label>用户名</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="请输入用户名"
              autoFocus
            />
          </div>
          <div className="form-group">
            <label>密码</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="请输入密码"
            />
          </div>
          <button type="submit" className="btn-primary btn-full">登录</button>
          <p style={{ textAlign: 'center', marginTop: 12, fontSize: 13, color: 'var(--text-light)' }}>
            没有账号？
            <button type="button" className="btn-text" onClick={() => { setError(''); onSwitchToRegister(); }}>
              去注册
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

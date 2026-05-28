import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function RegisterModal({ show, onClose, onSwitchToLogin, onSuccess }) {
  const { register } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  if (!show) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!username.trim() || !password.trim() || !confirm.trim()) {
      setError('请填写所有字段');
      return;
    }
    if (password !== confirm) {
      setError('两次密码输入不一致');
      return;
    }
    const result = register(username.trim(), password);
    if (result.success) {
      setUsername('');
      setPassword('');
      setConfirm('');
      onSuccess();
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="modal-overlay" style={{ opacity: 1, visibility: 'visible' }} onClick={(e) => {
      if (e.target === e.currentTarget) onClose();
    }}>
      <div className="modal">
        <div className="modal-header">
          <h2>注册</h2>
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
              placeholder="至少6位密码"
            />
          </div>
          <div className="form-group">
            <label>确认密码</label>
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="再次输入密码"
            />
          </div>
          <button type="submit" className="btn-primary btn-full">注册</button>
          <p style={{ textAlign: 'center', marginTop: 12, fontSize: 13, color: 'var(--text-light)' }}>
            已有账号？
            <button type="button" className="btn-text" onClick={() => { setError(''); onSwitchToLogin(); }}>
              去登录
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

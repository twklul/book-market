import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import LoginModal from '../components/LoginModal';
import RegisterModal from '../components/RegisterModal';
import Toast, { useToast } from '../components/Toast';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const { toasts, showToast } = useToast();
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  if (!user) {
    return (
      <div className="profile-page">
        <div className="empty-page">
          <div className="empty-icon">👤</div>
          <h2>请先登录</h2>
          <p>登录后查看个人中心和管理书架</p>
          <button className="btn-primary" style={{ marginTop: 16 }} onClick={() => setShowLogin(true)}>登录</button>
          <p style={{ marginTop: 12, fontSize: 13, color: 'var(--text-light)' }}>
            没有账号？
            <button className="btn-text" onClick={() => setShowRegister(true)}>去注册</button>
          </p>
        </div>
        <LoginModal show={showLogin} onClose={() => setShowLogin(false)} onSwitchToRegister={() => { setShowLogin(false); setShowRegister(true); }} onSuccess={() => { setShowLogin(false); showToast('登录成功！'); }} />
        <RegisterModal show={showRegister} onClose={() => setShowRegister(false)} onSwitchToLogin={() => { setShowRegister(false); setShowLogin(true); }} onSuccess={() => { setShowRegister(false); showToast('注册成功！'); }} />
        <Toast toasts={toasts} />
      </div>
    );
  }

  return (
    <div className="profile-page">
      <Toast toasts={toasts} />
      <div className="profile-header-v2">
        <div className="profile-avatar-v2">👤</div>
        <div className="profile-info-v2">
          <h2>{user.username}</h2>
          <div className="profile-stats">
            <span>在售 <strong>3</strong></span>
            <span>已售 <strong>12</strong></span>
            <span>好评率 <strong>98%</strong></span>
          </div>
        </div>
      </div>

      <div className="profile-grid-v2">
        <Link to="/profile/books" className="profile-card-v2">
          <span className="profile-card-icon">📚</span>
          <div>
            <strong>我的书架</strong>
            <p>管理在售书籍和求购清单</p>
          </div>
        </Link>
        <Link to="/orders" className="profile-card-v2">
          <span className="profile-card-icon">📋</span>
          <div>
            <strong>我的订单</strong>
            <p>查看购买和出售记录</p>
          </div>
        </Link>
        <Link to="/cart" className="profile-card-v2">
          <span className="profile-card-icon">🛒</span>
          <div>
            <strong>购物车</strong>
            <p>待结算的书籍</p>
          </div>
        </Link>
        <button className="profile-card-v2" onClick={() => { logout(); showToast('已退出登录'); navigate('/'); }}>
          <span className="profile-card-icon">🚪</span>
          <div style={{ textAlign: 'left' }}>
            <strong>退出登录</strong>
            <p>安全退出当前账号</p>
          </div>
        </button>
      </div>
    </div>
  );
}

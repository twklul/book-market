import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';

export default function Header() {
  const [searchText, setSearchText] = useState('');
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleSearch = () => {
    if (searchText.trim()) {
      navigate(`/?search=${encodeURIComponent(searchText.trim())}`);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <header className="header-v2">
      <div className="header-v2-inner">
        <Link to="/" className="logo-v2">
          <span className="logo-icon-v2">📚</span>
          <span className="logo-text-v2">书香流转</span>
        </Link>

        <div className="search-bar-v2">
          <input
            type="text"
            placeholder="搜索书名、作者或ISBN..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="btn-search-v2" onClick={handleSearch}>🔍</button>
        </div>

        <nav className="header-nav-v2">
          <Link to="/" className="nav-link-v2">首页</Link>
          <Link to="/cart" className="nav-link-v2 cart-link-v2">
            🛒 <span className="cart-badge-v2">{cartCount}</span>
          </Link>
          {user ? (
            <div className="user-menu-v2">
              <Link to="/profile" className="nav-link-v2">👤 {user.username}</Link>
              <button className="btn-logout-v2" onClick={() => { logout(); navigate('/'); }}>退出</button>
            </div>
          ) : (
            <Link to="/profile" className="btn-login-v2">登录</Link>
          )}
        </nav>
      </div>
    </header>
  );
}

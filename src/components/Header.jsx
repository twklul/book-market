export default function Header({ onOpenSell, onToggleCart, cartCount, search, onSearch, user, onOpenLogin, onLogout }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onSearch(e.target.value.trim());
  };

  return (
    <header className="header">
      <div className="header-top">
        <div className="logo">
          <span className="logo-icon">📖</span>
          <h1>书香流转</h1>
        </div>
        <div className="header-actions">
          <button className="btn-text" onClick={onOpenSell}>+ 我要卖书</button>
          <button className="btn-cart" onClick={onToggleCart}>
            🛒 <span className="cart-count">{cartCount}</span>
          </button>
          {user ? (
            <>
              <span style={{ fontSize: 14, color: 'var(--text)', fontWeight: 500 }}>
                👤 {user.username}
              </span>
              <button className="btn-text" onClick={onLogout}>退出</button>
            </>
          ) : (
            <button className="btn-login" onClick={onOpenLogin}>登录</button>
          )}
        </div>
      </div>
      <div className="search-bar">
        <input
          type="text"
          placeholder="搜索书名、作者或ISBN..."
          defaultValue={search}
          onKeyDown={handleKeyDown}
        />
        <button className="btn-primary" onClick={() => {
          const input = document.querySelector('.search-bar input');
          onSearch(input.value.trim());
        }}>搜索</button>
      </div>
    </header>
  );
}

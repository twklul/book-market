import { Link, useLocation } from 'react-router-dom';

const TABS = [
  { path: '/', icon: '🏠', label: '首页' },
  { path: '/cart', icon: '🛒', label: '购物车' },
  { path: '/', icon: '➕', label: '卖书', isAction: true },
  { path: '/orders', icon: '📋', label: '订单' },
  { path: '/profile', icon: '👤', label: '我的' },
];

export default function MobileTabBar() {
  const location = useLocation();

  return (
    <nav className="mobile-tab-bar">
      {TABS.map(tab => {
        const isActive = !tab.isAction && location.pathname === tab.path;
        return (
          <Link
            key={tab.label}
            to={tab.path}
            className={`mobile-tab${isActive ? ' active' : ''}${tab.isAction ? ' tab-action' : ''}`}
          >
            <span className="mobile-tab-icon">{tab.icon}</span>
            <span className="mobile-tab-label">{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

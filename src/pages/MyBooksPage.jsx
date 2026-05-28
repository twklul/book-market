import { useState } from 'react';
import { useBooks } from '../contexts/BookContext';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import SellModal from '../components/SellModal';
import Toast, { useToast } from '../components/Toast';

export default function MyBooksPage() {
  const { books } = useBooks();
  const { user } = useAuth();
  const { toasts, showToast } = useToast();
  const [activeTab, setActiveTab] = useState('selling');
  const [showSell, setShowSell] = useState(false);

  if (!user) {
    return (
      <div className="empty-page">
        <div className="empty-icon">📚</div>
        <h2>请先登录</h2>
        <Link to="/profile" className="btn-primary" style={{ display: 'inline-block', marginTop: 16 }}>去登录</Link>
      </div>
    );
  }

  // Simple mock: show some books as "user's listings"
  const myBooks = books.slice(0, 5);
  const soldBooks = [];
  const wishlist = [];

  return (
    <div className="my-books-page">
      <Toast toasts={toasts} />
      <div className="my-books-header">
        <h2>我的书架</h2>
        <button className="btn-primary" onClick={() => setShowSell(true)}>+ 发布新书</button>
      </div>

      <div className="orders-status-tabs">
        {[
          { key: 'selling', label: `在售 (${myBooks.length})` },
          { key: 'sold', label: `已售出 (${soldBooks.length})` },
          { key: 'wishlist', label: `求购清单 (${wishlist.length})` },
        ].map(t => (
          <button key={t.key} className={`tab${activeTab === t.key ? ' active' : ''}`} onClick={() => setActiveTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'selling' && (
        <div className="my-books-grid">
          {myBooks.map(book => (
            <div key={book.id} className="my-book-card">
              <div className={`book-cover fallback cover-${(book.id % 8) + 1}`} style={{ height: 160, fontSize: 36 }}>📖</div>
              <div className="my-book-info">
                <h4>{book.title}</h4>
                <p className="book-author">{book.author}</p>
                <p className="detail-price-current">¥{book.price}</p>
              </div>
              <div className="my-book-actions">
                <button className="btn-outline btn-small">编辑</button>
                <button className="btn-small" style={{ background: 'var(--accent)' }}>下架</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'sold' && (
        <p style={{ textAlign: 'center', color: 'var(--text-lighter)', padding: 60 }}>暂无已售出记录</p>
      )}

      {activeTab === 'wishlist' && (
        <p style={{ textAlign: 'center', color: 'var(--text-lighter)', padding: 60 }}>求购清单为空，快去逛逛吧~</p>
      )}

      <SellModal show={showSell} onClose={() => setShowSell(false)} onSuccess={() => showToast('发布成功！')} />
    </div>
  );
}

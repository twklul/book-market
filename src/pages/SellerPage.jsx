import { useParams, Link } from 'react-router-dom';
import { useBooks } from '../contexts/BookContext';

export default function SellerPage() {
  const { id } = useParams();
  const { books } = useBooks();
  const sellerBooks = books.filter(b => b.seller?.name === id);
  const seller = sellerBooks[0]?.seller || { name: id, avatar: '👤', rating: 4.8, verified: true, soldCount: 23 };

  return (
    <div className="seller-page">
      <div className="seller-header-v2">
        <div className="seller-avatar-lg">👤</div>
        <div className="seller-info-main">
          <h2>{seller.name} {seller.verified ? '✅' : ''}</h2>
          <div className="seller-stats">
            <span>⭐ {seller.rating}</span>
            <span>在售 <strong>{sellerBooks.length}</strong> 本</span>
            <span>已售 <strong>{seller.soldCount || 0}</strong> 本</span>
          </div>
          <div className="seller-tags">
            <span className="seller-tag">发货速度快</span>
            <span className="seller-tag">描述相符</span>
            <span className="seller-tag">态度好</span>
          </div>
        </div>
      </div>

      <h3 style={{ marginBottom: 16 }}>在售书籍</h3>
      {sellerBooks.length === 0 ? (
        <p style={{ color: 'var(--text-lighter)', textAlign: 'center', padding: 40 }}>该卖家暂无在售书籍</p>
      ) : (
        <div className="book-grid">
          {sellerBooks.map(book => {
            const coverClass = 'cover-' + ((book.id % 8) + 1);
            return (
              <Link to={`/book/${book.id}`} key={book.id} className="book-card">
                <div className={`book-cover fallback ${coverClass}`}>📖</div>
                <div className="book-title" title={book.title}>{book.title}</div>
                <div className="book-author">{book.author}</div>
                <div className="book-meta">
                  <span className="book-condition condition-good">{book.condition}</span>
                  <span className="book-price">{book.price}</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';

function CoverImage({ isbn, title }) {
  const [failed, setFailed] = useState(false);
  const src = isbn ? `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg` : null;
  if (!src || failed) {
    return <div className="bcard-cover fallback"><span>📖</span></div>;
  }
  return <img className="bcard-cover" src={src} alt={title} loading="lazy" onError={() => setFailed(true)} />;
}

export default function BookCardV2({ book, onAddToCart, onFavorite }) {
  const [fav, setFav] = useState(false);
  const condClass = book.condition.includes('五') || book.condition.includes('六') ? 'condition-fair'
    : book.condition.includes('七') ? 'condition-medium' : 'condition-good';

  const discount = book.originalPrice ? Math.round((1 - book.price / book.originalPrice) * 100) : 0;

  return (
    <div className="bcard">
      <Link to={`/book/${book.id}`} className="bcard-cover-wrap">
        <CoverImage isbn={book.isbn} title={book.title} />
        {book.status === 'sold' && <span className="bcard-status sold">已售出</span>}
        {book.status === 'reserved' && <span className="bcard-status reserved">预订中</span>}
        {discount > 0 && <span className="bcard-discount">-{discount}%</span>}
      </Link>
      <div className="bcard-body">
        <Link to={`/book/${book.id}`} className="bcard-title">{book.title}</Link>
        <p className="bcard-author">{book.author}{book.publisher ? ` / ${book.publisher}` : ''}</p>
        <div className="bcard-meta">
          <span className={`book-condition ${condClass}`}>{book.condition}</span>
          <span className="bcard-location">{book.location || '全国'}</span>
        </div>
        <div className="bcard-price-row">
          <span className="bcard-price">¥{book.price}</span>
          {book.originalPrice && <span className="bcard-price-original">¥{book.originalPrice}</span>}
        </div>
        {book.seller && (
          <div className="bcard-seller">
            <span className="bcard-seller-avatar">{book.seller.avatar}</span>
            <span className="bcard-seller-name">{book.seller.name}</span>
            <span className="bcard-seller-rating">⭐{book.seller.rating}</span>
            {book.seller.verified && <span className="bcard-verified">已认证</span>}
          </div>
        )}
      </div>
      <div className="bcard-actions">
        <button className="bcard-btn-fav" onClick={(e) => { e.preventDefault(); setFav(!fav); onFavorite?.(book); }}>
          {fav ? '❤️' : '🤍'}
        </button>
        <button
          className="bcard-btn-cart"
          onClick={(e) => { e.preventDefault(); if (book.status !== 'sold') onAddToCart(book); }}
          disabled={book.status === 'sold'}
        >
          {book.status === 'sold' ? '已售出' : '加入购物车'}
        </button>
      </div>
    </div>
  );
}

import { useState } from 'react';

function CoverImage({ isbn, title, className }) {
  const [failed, setFailed] = useState(false);
  const coverClass = className || '';
  const src = isbn ? `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg` : null;

  if (!src || failed) {
    return <div className={`book-cover fallback ${coverClass}`}>📖</div>;
  }

  return (
    <img
      className="book-cover"
      src={src}
      alt={title}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export default function BookCard({ book, onAddToCart, onDetail }) {
  const coverClass = 'cover-' + ((book.id % 8) + 1);
  let condClass = 'condition-good';
  if (book.condition.includes('五') || book.condition.includes('六')) condClass = 'condition-fair';
  else if (book.condition.includes('七')) condClass = 'condition-medium';

  return (
    <div className="book-card" onClick={() => onDetail(book)}>
      <CoverImage isbn={book.isbn} title={book.title} className={coverClass} />
      <div className="book-title" title={book.title}>{book.title}</div>
      <div className="book-author">{book.author}</div>
      <div className="book-meta">
        <span className={`book-condition ${condClass}`}>{book.condition}</span>
        <span className="book-price">{book.price}</span>
      </div>
      <div className="book-card-footer">
        <button className="btn-add-cart" onClick={(e) => { e.stopPropagation(); onAddToCart(book); }}>
          加入购物车
        </button>
        <button className="btn-detail" onClick={(e) => { e.stopPropagation(); onDetail(book); }}>
          详情
        </button>
      </div>
    </div>
  );
}

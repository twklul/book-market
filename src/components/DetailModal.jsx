import { useCart } from '../contexts/CartContext';

export default function DetailModal({ book, show, onClose }) {
  const { addToCart } = useCart();

  if (!show || !book) return null;

  return (
    <div className="modal-overlay" style={{ opacity: 1, visibility: 'visible' }} onClick={(e) => {
      if (e.target === e.currentTarget) onClose();
    }}>
      <div className="modal modal-detail">
        <div className="modal-header">
          <h2>{book.title}</h2>
          <button className="btn-close" onClick={onClose}>&times;</button>
        </div>
        <div className="detail-body">
          <div className="detail-meta">
            <p><strong>作者：</strong>{book.author}</p>
            <p><strong>ISBN：</strong>{book.isbn || '无'}</p>
            <p><strong>分类：</strong>{book.category}</p>
            <p><strong>品相：</strong>{book.condition}</p>
            <p><strong>售价：</strong><span className="price-highlight">¥{book.price}</span></p>
            <p><strong>描述：</strong>{book.desc || '暂无描述'}</p>
            <p><strong>联系方式：</strong>{book.contact || '无'}</p>
          </div>
          <button
            className="btn-primary add-cart-detail"
            onClick={() => { addToCart(book); onClose(); }}
          >
            加入购物车
          </button>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useCart } from '../contexts/CartContext';

function CartCoverImage({ isbn, title, coverClass }) {
  const [failed, setFailed] = useState(false);
  const src = isbn ? `https://covers.openlibrary.org/b/isbn/${isbn}-S.jpg` : null;

  if (!src || failed) {
    return (
      <div
        className={`cart-item-cover book-cover fallback ${coverClass}`}
        style={{ width: 60, height: 80, fontSize: 22 }}
      >
        📖
      </div>
    );
  }

  return (
    <img
      className="cart-item-cover"
      src={src}
      alt={title}
      style={{ width: 60, height: 80, objectFit: 'cover', borderRadius: 4, flexShrink: 0 }}
      onError={() => setFailed(true)}
    />
  );
}

export default function CartPanel({ show, onClose, onCheckout }) {
  const { cart, removeFromCart, cartTotal } = useCart();

  return (
    <>
      <div className={`cart-overlay${show ? ' show' : ''}`} onClick={onClose} />
      <div className={`cart-panel${show ? ' show' : ''}`}>
        <div className="cart-header">
          <h2>购物车</h2>
          <button className="btn-close" onClick={onClose}>&times;</button>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <p className="cart-empty">购物车是空的，快去逛逛吧~</p>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <CartCoverImage
                  isbn={item.isbn}
                  title={item.title}
                  coverClass={`cover-${(item.id % 8) + 1}`}
                />
                <div className="cart-item-info">
                  <div className="cart-item-title">{item.title}</div>
                  <div className="cart-item-author">{item.author} x{item.qty || 1}</div>
                  <div className="cart-item-price">¥{(item.price * (item.qty || 1)).toFixed(2)}</div>
                </div>
                <button
                  className="cart-item-remove"
                  onClick={() => removeFromCart(item.id)}
                >
                  &times;
                </button>
              </div>
            ))
          )}
        </div>
        <div className="cart-footer">
          <div className="cart-total">
            <span>合计：</span>
            <span className="cart-total-price">¥{cartTotal.toFixed(2)}</span>
          </div>
          <button
            className="btn-primary btn-full"
            onClick={onCheckout}
          >
            去结算
          </button>
        </div>
      </div>
    </>
  );
}

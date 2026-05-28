import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useBooks } from '../contexts/BookContext';
import { useState } from 'react';
import Toast, { useToast } from '../components/Toast';

function CartCoverImage({ isbn, title, coverClass }) {
  const [failed, setFailed] = useState(false);
  const src = isbn ? `https://covers.openlibrary.org/b/isbn/${isbn}-S.jpg` : null;

  if (!src || failed) {
    return <div className={`cart-item-cover book-cover fallback ${coverClass}`} style={{ width: 80, height: 106, fontSize: 28 }}>📖</div>;
  }
  return <img className="cart-item-cover" src={src} alt={title} style={{ width: 80, height: 106, objectFit: 'cover', borderRadius: 6 }} onError={() => setFailed(true)} />;
}

export default function CartPage() {
  const { cart, removeFromCart, updateQty, clearCart, cartCount, cartTotal } = useCart();
  const { books } = useBooks();
  const { toasts, showToast } = useToast();

  // Group by seller for multi-seller hint
  const sellerGroups = new Set(cart.map(item => {
    const book = books.find(b => b.id === item.id);
    return book?.seller?.name || '平台';
  }));
  const multiSeller = sellerGroups.size > 1;

  const handleCheckout = () => {
    if (cart.length === 0) {
      showToast('购物车是空的', 'error');
      return;
    }
    showToast(multiSeller ? '因多卖家商品，系统将自动分单结算（演示模式）' : '下单成功！（演示模式）');
    clearCart();
  };

  if (cart.length === 0) {
    return (
      <div className="empty-page">
        <Toast toasts={toasts} />
        <div className="empty-icon">🛒</div>
        <h2>购物车是空的</h2>
        <p>快去逛逛，发现好书吧~</p>
        <Link to="/" className="btn-primary" style={{ display: 'inline-block', marginTop: 16 }}>去逛逛</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <Toast toasts={toasts} />
      <div className="cart-page-inner">
        <div className="cart-page-list">
          <h2>购物车（{cartCount} 件）</h2>
          {cart.map(item => {
            const book = books.find(b => b.id === item.id);
            return (
              <div key={item.id} className="cart-page-item">
                <CartCoverImage isbn={item.isbn} title={item.title} coverClass={`cover-${(item.id % 8) + 1}`} />
                <div className="cart-page-item-info">
                  <Link to={`/book/${item.id}`} className="cart-page-item-title">{item.title}</Link>
                  <p className="cart-page-item-author">{item.author}</p>
                  {book?.condition && <span className={`book-condition condition-good`} style={{ fontSize: 11 }}>{book.condition}</span>}
                </div>
                <div className="cart-page-item-price">
                  <span className="detail-price-current">¥{item.price.toFixed(2)}</span>
                  {book?.originalPrice && <span className="detail-price-original" style={{ fontSize: 12 }}>¥{book.originalPrice}</span>}
                </div>
                <div className="cart-page-item-qty">
                  <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                  <span className="qty-val">{item.qty || 1}</span>
                  <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                </div>
                <button className="cart-item-remove" onClick={() => removeFromCart(item.id)} style={{ fontSize: 20 }}>🗑️</button>
              </div>
            );
          })}
        </div>
        <div className="cart-page-sidebar">
          <div className="cart-summary-card">
            <h3>订单摘要</h3>
            <div className="cart-summary-row">
              <span>商品数量</span>
              <span>{cartCount} 件</span>
            </div>
            <div className="cart-summary-row">
              <span>合计</span>
              <span className="cart-summary-total">¥{cartTotal.toFixed(2)}</span>
            </div>
            {multiSeller && (
              <div className="cart-multi-seller-hint">
                ⚠️ 购物车含 {sellerGroups.size} 位卖家的商品，将分单结算
              </div>
            )}
            <button className="btn-primary btn-full btn-lg" onClick={handleCheckout}>去结算</button>
            <p className="cart-summary-note">结算为演示模式，不会产生真实交易</p>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBooks } from '../contexts/BookContext';

const ORDER_STATUSES = [
  { key: 'all', label: '全部' },
  { key: 'pending', label: '待付款' },
  { key: 'paid', label: '待发货' },
  { key: 'shipped', label: '待收货' },
  { key: 'completed', label: '已完成' },
];

const STATUS_LABELS = {
  pending: '待付款', paid: '待发货', shipped: '待收货',
  received: '待评价', completed: '已完成', cancelled: '已取消',
};

const STATUS_STEPS = ['pending', 'paid', 'shipped', 'received', 'completed'];

const DEMO_ORDERS = [
  { id: '20260528001', items: [{ title: '百年孤独', price: 25, qty: 1, isbn: '9787544253994' }], totalPrice: 25, status: 'shipped', createdAt: '2026-05-28 10:30', tracking: 'SF1234567890' },
  { id: '20260527001', items: [{ title: '小王子', price: 18, qty: 1, isbn: '9787020042494' }], totalPrice: 18, status: 'completed', createdAt: '2026-05-27 14:20' },
  { id: '20260525001', items: [{ title: 'Python编程：从入门到实践', price: 38, qty: 1, isbn: '9787115428028' }, { title: 'JavaScript高级程序设计', price: 42, qty: 1, isbn: '9787115545381' }], totalPrice: 80, status: 'completed', createdAt: '2026-05-25 09:15' },
];

export default function OrdersPage() {
  const [activeStatus, setActiveStatus] = useState('all');
  const { books } = useBooks();

  const filteredOrders = activeStatus === 'all'
    ? DEMO_ORDERS
    : DEMO_ORDERS.filter(o => o.status === activeStatus);

  return (
    <div className="orders-page">
      <h2 className="page-title">我的订单</h2>

      <div className="orders-status-tabs">
        {ORDER_STATUSES.map(s => (
          <button
            key={s.key}
            className={`tab${activeStatus === s.key ? ' active' : ''}`}
            onClick={() => setActiveStatus(s.key)}
          >
            {s.label}
          </button>
        ))}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="empty-page" style={{ padding: 60 }}>
          <p style={{ color: 'var(--text-lighter)' }}>暂无订单</p>
          <Link to="/" className="btn-primary" style={{ display: 'inline-block', marginTop: 16 }}>去逛逛</Link>
        </div>
      ) : (
        <div className="orders-list">
          {filteredOrders.map(order => {
            const currentStep = STATUS_STEPS.indexOf(order.status);
            return (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <span className="order-id">订单号：{order.id}</span>
                  <span className="order-date">{order.createdAt}</span>
                  <span className={`order-status status-${order.status}`}>{STATUS_LABELS[order.status]}</span>
                </div>

                <div className="order-progress">
                  {STATUS_STEPS.slice(0, 4).map((step, i) => (
                    <div key={step} className={`progress-step${i <= currentStep ? ' done' : ''}${i === currentStep ? ' current' : ''}`}>
                      <div className="progress-dot" />
                      <span className="progress-label">{{ pending: '待付款', paid: '待发货', shipped: '待收货', received: '待评价' }[step]}</span>
                      {i < 3 && <div className={`progress-line${i < currentStep ? ' done' : ''}`} />}
                    </div>
                  ))}
                </div>

                <div className="order-items">
                  {order.items.map((item, i) => {
                    const book = books.find(b => b.id === item.id);
                    return (
                      <div key={i} className="order-item">
                        <div className="cart-item-cover book-cover fallback cover-1" style={{ width: 60, height: 80, fontSize: 20 }}>📖</div>
                        <div className="order-item-info">
                          <p className="order-item-title">{item.title}</p>
                          <p className="order-item-price">¥{item.price.toFixed(2)} x {item.qty}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {order.tracking && (
                  <div className="order-tracking">
                    <span>📦 物流单号：{order.tracking}</span>
                  </div>
                )}

                <div className="order-footer">
                  <span className="order-total">合计：<strong>¥{order.totalPrice.toFixed(2)}</strong></span>
                  <div className="order-actions">
                    {order.status === 'pending' && <button className="btn-primary btn-small">去付款</button>}
                    {order.status === 'shipped' && <button className="btn-primary btn-small">确认收货</button>}
                    {order.status === 'received' && <button className="btn-outline btn-small">去评价</button>}
                    {order.status === 'completed' && <button className="btn-outline btn-small">再次购买</button>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

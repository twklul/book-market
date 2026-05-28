import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { useBooks } from '../contexts/BookContext';
import { useCart } from '../contexts/CartContext';
import Toast, { useToast } from '../components/Toast';

export default function DetailPage() {
  const { id } = useParams();
  const { books } = useBooks();
  const { addToCart } = useCart();
  const { toasts, showToast } = useToast();
  const book = books.find(b => b.id === parseInt(id));
  const [activeTab, setActiveTab] = useState('detail');
  const [selectedImage, setSelectedImage] = useState(0);

  if (!book) {
    return (
      <div style={{ textAlign: 'center', padding: 80 }}>
        <h2>书籍不存在</h2>
        <Link to="/" className="btn-primary" style={{ display: 'inline-block', marginTop: 16 }}>返回首页</Link>
      </div>
    );
  }

  const images = book.images?.length ? book.images : [null];
  const displayImage = images[selectedImage];
  const coverSrc = displayImage || (book.isbn ? `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg` : null);

  const relatedBooks = books.filter(b => b.id !== book.id && b.category === book.category).slice(0, 4);

  return (
    <>
      <Toast toasts={toasts} />
      <div className="detail-page">
        <div className="detail-top">
          <div className="detail-gallery">
            <div className="detail-main-image">
              {coverSrc ? (
                <img src={coverSrc} alt={book.title} />
              ) : (
                <div className="book-cover fallback" style={{ height: 400, fontSize: 64 }}>📖</div>
              )}
            </div>
            {images.length > 1 && (
              <div className="detail-thumbs">
                {images.map((img, i) => (
                  <div key={i} className={`detail-thumb${i === selectedImage ? ' active' : ''}`} onClick={() => setSelectedImage(i)}>
                    {img ? <img src={img} alt="" /> : <div className="book-cover fallback cover-1" style={{ width: 60, height: 80, fontSize: 20 }}>📖</div>}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="detail-info">
            <h1 className="detail-title-v2">{book.title}</h1>
            <p className="detail-author-v2">{book.author} {book.publisher ? `/ ${book.publisher}` : ''}</p>
            <div className="detail-condition-row">
              <span className={`book-condition ${book.condition.includes('五') || book.condition.includes('六') ? 'condition-fair' : book.condition.includes('七') ? 'condition-medium' : 'condition-good'}`}>{book.condition}</span>
              {book.status === 'sold' && <span className="status-badge sold">已售出</span>}
              {book.status === 'reserved' && <span className="status-badge reserved">预订中</span>}
            </div>
            <div className="detail-price-row">
              <span className="detail-price-current">¥{book.price}</span>
              {book.originalPrice && <span className="detail-price-original">¥{book.originalPrice}</span>}
              {book.originalPrice && <span className="detail-price-save">省 ¥{(book.originalPrice - book.price).toFixed(1)}</span>}
            </div>
            {book.seller && (
              <Link to={`/seller/${book.seller.name}`} className="detail-seller-card">
                <span className="seller-avatar">👤</span>
                <div className="seller-info-v2">
                  <span className="seller-name-v2">{book.seller.name} {book.seller.verified ? '✅' : ''}</span>
                  <span className="seller-rating-v2">⭐ {book.seller.rating} · 已售 {book.seller.soldCount || 0} 本</span>
                </div>
              </Link>
            )}
            <div className="detail-meta-v2">
              <p><strong>交易地点：</strong>{book.location || '邮寄/自提'}</p>
              <p><strong>联系方式：</strong>{book.contact || '无'}</p>
              <p><strong>上架时间：</strong>{book.date}</p>
            </div>
            <div className="detail-actions-v2">
              <button className="btn-primary btn-lg" onClick={() => { addToCart(book); showToast('已加入购物车'); }}>加入购物车</button>
              <button className="btn-outline btn-lg">联系卖家</button>
              <button className="btn-icon-v2" title="收藏">🤍</button>
            </div>
          </div>
        </div>

        <div className="detail-tabs">
          {['detail', 'photos', 'trade', 'qa'].map(t => (
            <button key={t} className={`detail-tab${activeTab === t ? ' active' : ''}`} onClick={() => setActiveTab(t)}>
              {{ detail: '商品详情', photos: '实物照片', trade: '交易说明', qa: '留言问答' }[t]}
            </button>
          ))}
        </div>

        <div className="detail-tab-content">
          {activeTab === 'detail' && (
            <div>
              {book.isbn && <p><strong>ISBN：</strong>{book.isbn}</p>}
              {book.publisher && <p><strong>出版社：</strong>{book.publisher}</p>}
              {book.pages && <p><strong>页数：</strong>{book.pages}</p>}
              {book.edition && <p><strong>版次：</strong>{book.edition}</p>}
              <p><strong>描述：</strong>{book.desc || '暂无描述'}</p>
            </div>
          )}
          {activeTab === 'photos' && (
            <div className="detail-photos-grid">
              {book.images?.length ? book.images.map((img, i) => (
                <img key={i} src={img} alt={`实拍${i + 1}`} />
              )) : <p style={{ color: 'var(--text-lighter)' }}>暂无实物照片</p>}
            </div>
          )}
          {activeTab === 'trade' && (
            <div>
              <p><strong>自提地点：</strong>{book.location || '联系卖家确认'}</p>
              <p><strong>邮寄方式：</strong>快递到付 / 协商运费</p>
              <p><strong>退换政策：</strong>支持24小时内退换（书籍与描述不符的情况下）</p>
            </div>
          )}
          {activeTab === 'qa' && (
            <div>
              <div className="qa-list">
                <div className="qa-item">
                  <div className="qa-q"><span className="qa-tag">问</span>书内页有没有破损或污渍？</div>
                  <div className="qa-a"><span className="qa-tag answer">答</span>内页完好，没有破损和污渍，可以放心~</div>
                  <span className="qa-date">2026-05-25</span>
                </div>
                <div className="qa-item">
                  <div className="qa-q"><span className="qa-tag">问</span>可以包邮吗？</div>
                  <div className="qa-a"><span className="qa-tag answer">答</span>同城自提免运费，邮寄的话需协商运费哦</div>
                  <span className="qa-date">2026-05-24</span>
                </div>
              </div>
              <div className="qa-form">
                <input type="text" placeholder="向卖家提问..." />
                <button className="btn-small">提问</button>
              </div>
            </div>
          )}
        </div>

        {relatedBooks.length > 0 && (
          <div className="section" style={{ marginTop: 32, padding: 0 }}>
            <h3 className="section-title">同类推荐</h3>
            <div className="bcard-grid">
              {relatedBooks.slice(0, 4).map(b => {
                const condClass = b.condition.includes('五') || b.condition.includes('六') ? 'condition-fair'
                  : b.condition.includes('七') ? 'condition-medium' : 'condition-good';
                const disc = b.originalPrice ? Math.round((1 - b.price / b.originalPrice) * 100) : 0;
                return (
                  <Link to={`/book/${b.id}`} key={b.id} className="bcard" onClick={() => window.scrollTo(0, 0)}>
                    <div className="bcard-cover-wrap">
                      {b.isbn ? (
                        <img className="bcard-cover" src={`https://covers.openlibrary.org/b/isbn/${b.isbn}-M.jpg`} alt={b.title} loading="lazy"
                          onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
                      ) : null}
                      <div className="bcard-cover fallback" style={{ display: b.isbn ? 'none' : 'flex' }}>📖</div>
                      {disc > 0 && <span className="bcard-discount">-{disc}%</span>}
                    </div>
                    <div className="bcard-body">
                      <span className="bcard-title">{b.title}</span>
                      <p className="bcard-author">{b.author}</p>
                      <div className="bcard-meta">
                        <span className={`book-condition ${condClass}`}>{b.condition}</span>
                      </div>
                      <div className="bcard-price-row">
                        <span className="bcard-price">¥{b.price}</span>
                        {b.originalPrice && <span className="bcard-price-original">¥{b.originalPrice}</span>}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="detail-float-bar">
        <div className="detail-float-inner">
          <div className="detail-float-price">
            <span className="detail-price-current">¥{book.price}</span>
          </div>
          <div className="detail-float-actions">
            <button className="btn-primary btn-lg" onClick={() => { addToCart(book); showToast('已加入购物车'); }}>立即购买</button>
            <button className="btn-outline btn-lg">联系卖家</button>
          </div>
        </div>
      </div>
    </>
  );
}

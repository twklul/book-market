import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useBooks } from '../contexts/BookContext';
import { useCart } from '../contexts/CartContext';
import Banner from '../components/home/Banner';
import CategoryEntry from '../components/home/CategoryEntry';
import FeaturedBooks from '../components/home/FeaturedBooks';
import ServiceHighlight from '../components/home/ServiceHighlight';
import NavTabs from '../components/NavTabs';
import Sidebar from '../components/Sidebar';
import BookGrid from '../components/BookGrid';
import Toast, { useToast } from '../components/Toast';

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const searchFromUrl = searchParams.get('search') || '';
  const categoryFromUrl = searchParams.get('category') || '';

  const {
    currentCategory, setCurrentCategory,
    currentFilters, setCurrentFilters,
    currentPage, setCurrentPage,
    filteredBooks, books, resetFilters,
  } = useBooks();
  const { addToCart } = useCart();
  const { toasts, showToast } = useToast();

  const [detailBook, setDetailBook] = useState(null);

  // Apply URL params on mount
  useEffect(() => {
    if (categoryFromUrl) {
      setCurrentCategory(categoryFromUrl);
    }
    if (searchFromUrl) {
      setCurrentFilters(prev => ({ ...prev, search: searchFromUrl }));
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const totalPages = Math.ceil(filteredBooks.length / 8);
  const safePage = currentPage > totalPages ? totalPages || 1 : currentPage;

  const handleAddToCart = (book) => {
    addToCart(book);
    showToast(`"${book.title}" 已加入购物车`);
  };

  // Hot books: top by favorites
  const hotBooks = [...books].sort((a, b) => (b.favorites || 0) - (a.favorites || 0)).slice(0, 8);

  return (
    <>
      <Toast toasts={toasts} />

      <div className="home-banner-gap">
        <Banner />
      </div>

      <CategoryEntry />

      <FeaturedBooks title="热门推荐" books={hotBooks} onAddToCart={handleAddToCart} />

      <NavTabs current={currentCategory} onChange={(cat) => { setCurrentCategory(cat); setCurrentPage(1); }} />

      <div className="main-container">
        <Sidebar filters={currentFilters} onFilterChange={(f) => { setCurrentFilters(f); setCurrentPage(1); }} onReset={resetFilters} />
        <BookGrid
          books={filteredBooks}
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          onAddToCart={handleAddToCart}
          onDetail={(book) => setDetailBook(book)}
        />
      </div>

      <ServiceHighlight />

      {detailBook && (
        <div className="modal-overlay" style={{ opacity: 1, visibility: 'visible' }} onClick={(e) => {
          if (e.target === e.currentTarget) setDetailBook(null);
        }}>
          <div className="modal modal-detail">
            <div className="modal-header">
              <h2>{detailBook.title}</h2>
              <button className="btn-close" onClick={() => setDetailBook(null)}>&times;</button>
            </div>
            <div className="detail-body">
              <div className="detail-meta">
                <p><strong>作者：</strong>{detailBook.author}</p>
                <p><strong>ISBN：</strong>{detailBook.isbn || '无'}</p>
                <p><strong>分类：</strong>{detailBook.category}</p>
                <p><strong>品相：</strong>{detailBook.condition}</p>
                <p><strong>售价：</strong><span className="price-highlight">¥{detailBook.price}</span></p>
                {detailBook.originalPrice && <p><strong>原价：</strong><span style={{ textDecoration: 'line-through', color: 'var(--text-lighter)' }}>¥{detailBook.originalPrice}</span></p>}
                {detailBook.publisher && <p><strong>出版社：</strong>{detailBook.publisher}</p>}
                <p><strong>描述：</strong>{detailBook.desc || '暂无描述'}</p>
                <p><strong>交易地点：</strong>{detailBook.location || '邮寄/自提'}</p>
                <p><strong>联系方式：</strong>{detailBook.contact || '无'}</p>
                {detailBook.seller && (
                  <p><strong>卖家：</strong>{detailBook.seller.name} {detailBook.seller.verified ? '✅已认证' : ''} ⭐{detailBook.seller.rating}</p>
                )}
              </div>
              <button className="btn-primary add-cart-detail" onClick={() => handleAddToCart(detailBook)}>加入购物车</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

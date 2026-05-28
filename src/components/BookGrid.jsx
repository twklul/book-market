import { useRef, useEffect } from 'react';
import BookCard from './BookCard';

const PAGE_SIZE = 8;

export default function BookGrid({ books, currentPage, totalPages, onPageChange, onAddToCart, onDetail }) {
  const contentRef = useRef(null);
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageBooks = books.slice(start, start + PAGE_SIZE);

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [currentPage]);

  return (
    <main className="content" ref={contentRef}>
      <div className="result-info">
        <span>共 {books.length} 本书</span>
        <span className="active-filter"></span>
      </div>
      <div className="book-grid">
        {pageBooks.length === 0 ? (
          <p style={{ gridColumn: '1/-1', textAlign: 'center', color: '#999', padding: '60px 0' }}>
            没有找到匹配的书籍
          </p>
        ) : (
          pageBooks.map(book => (
            <BookCard
              key={book.id}
              book={book}
              onAddToCart={onAddToCart}
              onDetail={onDetail}
            />
          ))
        )}
      </div>
      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="page-btn"
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
          >
            &laquo;
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button
              key={p}
              className={`page-btn${p === currentPage ? ' active' : ''}`}
              onClick={() => onPageChange(p)}
            >
              {p}
            </button>
          ))}
          <button
            className="page-btn"
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
          >
            &raquo;
          </button>
        </div>
      )}
    </main>
  );
}

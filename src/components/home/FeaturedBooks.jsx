import BookCardV2 from './BookCardV2';

export default function FeaturedBooks({ title, books, onAddToCart }) {
  if (!books.length) return null;

  return (
    <section className="section">
      <h3 className="section-title">{title || '推荐书籍'}</h3>
      <div className="bcard-grid">
        {books.map(book => (
          <BookCardV2 key={book.id} book={book} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  );
}

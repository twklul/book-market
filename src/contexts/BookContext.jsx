import { createContext, useContext, useState, useMemo, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import DEFAULT_BOOKS from '../data/defaultBooks';

const BookContext = createContext(null);

export function BookProvider({ children }) {
  const [books, setBooks] = useLocalStorage('bookmarket_books', DEFAULT_BOOKS);
  const [currentCategory, setCurrentCategory] = useState('all');
  const [currentFilters, setCurrentFilters] = useState({
    conditions: [],
    priceMin: null,
    priceMax: null,
    sort: 'default',
    search: '',
  });
  const [currentPage, setCurrentPage] = useState(1);

  const addBook = useCallback((book) => {
    setBooks(prev => [book, ...prev]);
  }, [setBooks]);

  const filteredBooks = useMemo(() => {
    let result = [...books];

    if (currentCategory !== 'all') {
      result = result.filter(b => b.category === currentCategory);
    }

    if (currentFilters.search) {
      const s = currentFilters.search.toLowerCase();
      result = result.filter(b =>
        b.title.toLowerCase().includes(s) ||
        b.author.toLowerCase().includes(s) ||
        b.isbn.includes(s)
      );
    }

    if (currentFilters.conditions.length > 0) {
      result = result.filter(b => currentFilters.conditions.includes(b.condition));
    }

    if (currentFilters.priceMin !== null && currentFilters.priceMin !== '') {
      result = result.filter(b => b.price >= Number(currentFilters.priceMin));
    }
    if (currentFilters.priceMax !== null && currentFilters.priceMax !== '') {
      result = result.filter(b => b.price <= Number(currentFilters.priceMax));
    }

    switch (currentFilters.sort) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'newest': result.sort((a, b) => new Date(b.date) - new Date(a.date)); break;
    }

    return result;
  }, [books, currentCategory, currentFilters]);

  const resetFilters = useCallback(() => {
    setCurrentCategory('all');
    setCurrentFilters({ conditions: [], priceMin: null, priceMax: null, sort: 'default', search: '' });
    setCurrentPage(1);
  }, []);

  const value = useMemo(() => ({
    books,
    addBook,
    currentCategory,
    setCurrentCategory,
    currentFilters,
    setCurrentFilters,
    currentPage,
    setCurrentPage,
    filteredBooks,
    resetFilters,
  }), [books, addBook, currentCategory, currentFilters, currentPage, filteredBooks, resetFilters]);

  return <BookContext.Provider value={value}>{children}</BookContext.Provider>;
}

export function useBooks() {
  const ctx = useContext(BookContext);
  if (!ctx) throw new Error('useBooks must be used within BookProvider');
  return ctx;
}

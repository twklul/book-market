import { HashRouter, Routes, Route } from 'react-router-dom';
import { BookProvider } from './contexts/BookContext';
import { CartProvider } from './contexts/CartContext';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import CartPage from './pages/CartPage';
import OrdersPage from './pages/OrdersPage';
import ProfilePage from './pages/ProfilePage';
import MyBooksPage from './pages/MyBooksPage';
import SellerPage from './pages/SellerPage';

export default function App() {
  return (
    <AuthProvider>
      <BookProvider>
        <CartProvider>
          <HashRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/book/:id" element={<DetailPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/orders" element={<OrdersPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/profile/books" element={<MyBooksPage />} />
                <Route path="/seller/:id" element={<SellerPage />} />
              </Route>
            </Routes>
          </HashRouter>
        </CartProvider>
      </BookProvider>
    </AuthProvider>
  );
}

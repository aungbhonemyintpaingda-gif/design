import { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigationType, Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import SearchOverlay from './components/SearchOverlay/SearchOverlay';
import Home from './pages/Home/Home';
import Shop from './pages/Shop/Shop';
import ProductDetails from './pages/ProductDetails/ProductDetails';
import Cart from './pages/Cart/Cart';
import Checkout from './pages/Checkout/Checkout';
import About from './pages/About/About';
import ClientServices from './pages/ClientServices/ClientServices';
import Journal from './pages/Journal/Journal';
import JournalArticle from './pages/JournalArticle/JournalArticle';
import DesignConcept from './pages/DesignConcept/DesignConcept';
import Season from './pages/Season/Season';
import './App.css';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  const navType = useNavigationType();
  useEffect(() => {
    if (navType !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    }
  }, [pathname, search, navType]);
  return null;
}

function AnimatedPage() {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="page-enter">
      <Outlet />
    </div>
  );
}

function AppContent() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [overlayActive, setOverlayActive] = useState(false);

  useEffect(() => {
    if (overlayActive) {
      document.body.classList.add('ui-overlay-active');
    } else {
      document.body.classList.remove('ui-overlay-active');
    }
    return () => document.body.classList.remove('ui-overlay-active');
  }, [overlayActive]);

  return (
    <>
      <div className={`ui-chrome ${overlayActive ? 'ui-chrome-hidden' : ''}`}>
        <Header onOpenSearch={() => setSearchOpen(true)} />
      </div>
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <ScrollToTop />
      <Routes>
        <Route element={<AnimatedPage />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:slug" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/about" element={<About />} />
          <Route path="/client-services" element={<ClientServices />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:slug" element={<JournalArticle />} />
          <Route path="/design-concept" element={<DesignConcept />} />
          <Route path="/season" element={<Season onOverlayChange={setOverlayActive} />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
      <div className={`ui-chrome ${overlayActive ? 'ui-chrome-hidden' : ''}`}>
        <Footer />
      </div>
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter basename="/design">
        <AppContent />
      </BrowserRouter>
    </CartProvider>
  );
}

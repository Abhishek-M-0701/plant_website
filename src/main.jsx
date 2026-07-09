import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AppProviders } from './context';
import { MainLayout } from './layouts/MainLayout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import './styles/global.css';

import PlantDetails from './pages/PlantDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import About from './pages/About';
import Contact from './pages/Contact';
import Care from './pages/Care';
import Categories from './pages/Categories';
import Blog from './pages/Blog';

// ── Lazy-loaded pages (added as project grows) ──
const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20">
    <span className="text-8xl mb-6">🌿</span>
    <h1 className="text-5xl font-heading font-bold text-text mb-4">404</h1>
    <p className="text-xl text-text-muted mb-8">This page has wandered into the wilderness.</p>
    <a href="/" className="px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-hover transition-colors">
      Back to Home
    </a>
  </div>
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <AppProviders>
        <BrowserRouter>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/shop/:id" element={<PlantDetails />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/care" element={<Care />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AppProviders>
    </HelmetProvider>
  </StrictMode>
);

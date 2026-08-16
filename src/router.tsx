import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '@/components/layout/RootLayout';

// §9: Home stays in the main bundle (most common landing page). Product
// Detail, Gallery, and Contact (form logic) are split into separate chunks.
import Home from '@/pages/Home';
import About from '@/pages/About';
import Products from '@/pages/Products';
import OEMPrivateLabel from '@/pages/OEMPrivateLabel';
import Manufacturing from '@/pages/Manufacturing';
import Quality from '@/pages/Quality';
import Credentials from '@/pages/Credentials';
import NotFound from '@/pages/NotFound';

const ProductDetail = lazy(() => import('@/pages/ProductDetail'));
const Gallery = lazy(() => import('@/pages/Gallery'));
const Contact = lazy(() => import('@/pages/Contact'));

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/products', element: <Products /> },
      { path: '/products/:category', element: <Products /> },
      { path: '/products/:category/:slug', element: <ProductDetail /> },
      { path: '/oem-private-label', element: <OEMPrivateLabel /> },
      { path: '/manufacturing', element: <Manufacturing /> },
      { path: '/quality', element: <Quality /> },
      { path: '/credentials', element: <Credentials /> },
      { path: '/gallery', element: <Gallery /> },
      { path: '/contact', element: <Contact /> },
      { path: '/404', element: <NotFound /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

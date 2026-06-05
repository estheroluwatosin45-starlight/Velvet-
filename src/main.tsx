import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App.tsx';
import './index.css';

// Apply saved theme safely
const savedTheme = localStorage.getItem('velvet_color_theme');
if (savedTheme) {
  document.documentElement.setAttribute('data-theme', savedTheme);
}

// Import pages
import { Home } from './pages/Home.tsx';
import { About } from './pages/About.tsx';
import { Blog } from './pages/Blog.tsx';
import { BlogDetail } from './pages/BlogDetail.tsx';
import { Contact } from './pages/Contact.tsx';
import { Admin } from './pages/Admin.tsx';
import { Layout } from './components/Layout.tsx';

import { SetupModal } from './components/SetupModal.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <>
        <SetupModal />
        <Layout />
      </>
    ),
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'blog', element: <Blog /> },
      { path: 'blog/:slug', element: <BlogDetail /> },
      { path: 'contact', element: <Contact /> },
      { path: 'admin', element: <Admin /> },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);


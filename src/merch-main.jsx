import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './merch.css';
import { MerchPage } from './pages/MerchPage.jsx';

createRoot(document.getElementById('merch-root')).render(
  <StrictMode>
    <MerchPage />
  </StrictMode>
);

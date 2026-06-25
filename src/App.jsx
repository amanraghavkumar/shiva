import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import InquiryModal from './components/InquiryModal';
import Toast from './components/Toast';
import ProductPreviewModal from './components/ProductPreviewModal';

import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Infrastructure from './pages/Infrastructure';
import QualitySustainability from './pages/QualitySustainability';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activePage, setActivePage] = useState('home');
  
  // Modals & Notifications
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [inquirySubject, setInquirySubject] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [previewProduct, setPreviewProduct] = useState(null);

  const handleOpenInquiry = (subject = 'General Export Inquiry') => {
    setInquirySubject(subject);
    setInquiryModalOpen(true);
  };

  const handleSubmitSuccess = (partnerName) => {
    setToastMessage(partnerName);
  };

  const handlePreviewProduct = (prod) => {
    setPreviewProduct(prod);
  };

  const renderActivePage = () => {
    switch (activePage) {
      case 'home':
        return (
          <Home
            setActivePage={setActivePage}
            onOpenInquiry={handleOpenInquiry}
            onPreviewProduct={handlePreviewProduct}
          />
        );
      case 'about':
        return <About onOpenInquiry={handleOpenInquiry} />;
      case 'products':
        return (
          <Products
            onOpenInquiry={handleOpenInquiry}
            onPreviewProduct={handlePreviewProduct}
          />
        );
      case 'infrastructure':
        return <Infrastructure onOpenInquiry={handleOpenInquiry} />;
      case 'quality':
        return <QualitySustainability onOpenInquiry={handleOpenInquiry} />;
      case 'gallery':
        return <Gallery onOpenInquiry={handleOpenInquiry} />;
      case 'contact':
        return (
          <Contact
            onOpenInquiry={handleOpenInquiry}
            onSubmitSuccess={handleSubmitSuccess}
          />
        );
      default:
        return (
          <Home
            setActivePage={setActivePage}
            onOpenInquiry={handleOpenInquiry}
            onPreviewProduct={handlePreviewProduct}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#04120a] text-slate-100 font-sans selection:bg-emerald-500 selection:text-black relative">
      {/* Animated Loading Screen */}
      <AnimatePresence>
        {isLoading && <LoadingScreen onFinish={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <>
          {/* Fixed Glassmorphism Navbar */}
          <Navbar
            activePage={activePage}
            setActivePage={setActivePage}
            onOpenInquiry={handleOpenInquiry}
          />

          {/* Page Content Switcher with Transition */}
          <main className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
              >
                {renderActivePage()}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Premium Footer */}
          <Footer
            setActivePage={setActivePage}
            onOpenInquiry={handleOpenInquiry}
          />

          {/* Global Inquiry Modal Popup */}
          <InquiryModal
            isOpen={inquiryModalOpen}
            onClose={() => setInquiryModalOpen(false)}
            initialSubject={inquirySubject}
            onSubmitSuccess={handleSubmitSuccess}
          />

          {/* High-Res Product Preview Modal */}
          <ProductPreviewModal
            product={previewProduct}
            onClose={() => setPreviewProduct(null)}
            onQuote={handleOpenInquiry}
          />

          {/* Success Toast Notification Popup */}
          <Toast
            message={toastMessage}
            onClose={() => setToastMessage('')}
          />
        </>
      )}
    </div>
  );
}

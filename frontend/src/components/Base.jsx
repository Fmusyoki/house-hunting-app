import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
// Base wraps every page — just like your existing usage:
//   <Base> ... page content ... </Base>
// Navbar is rendered once here and persists across all pages.

const Base = ({ children }) => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Base;

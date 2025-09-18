import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import Accordion from './components/Accordion';
import CartSlider from './components/CartSlider';
import Footer from './components/Footer';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}
      
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={toggleSidebar} />
      
      {/* Main Content */}
      <div className="flex flex-col min-h-screen">
        <Header onToggleSidebar={toggleSidebar} />
        
        <main className="flex-1">
          <Hero />
          <Accordion />
          <CartSlider />
        </main>
        
        <Footer />
      </div>
    </div>
  );
}

export default App;
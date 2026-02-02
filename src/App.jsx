import React, { useState } from 'react';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Featured from './components/Featured';
import MenuGrid from './components/MenuGrid';
import Testimonials from './components/Testimonials';
import Chefs from './components/Chefs';
import Footer from './components/Footer';
import OrderSidebar from './components/OrderSidebar';

function App() {
  const [count, setCount] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // استمع لحدث فتح الصفحة الجانبية
  React.useEffect(() => {
    const handler = () => setSidebarOpen(true);
    window.addEventListener('openOrderSidebar', handler);
    return () => window.removeEventListener('openOrderSidebar', handler);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-white selection:bg-orange-500 selection:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />

        <div className="relative">
          {/* Background Glows for the whole page */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
            <div className="absolute top-[10%] -left-[10%] w-[40%] h-[40%] bg-orange-500/5 blur-[120px] rounded-full"></div>
            <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] bg-orange-500/5 blur-[120px] rounded-full"></div>
          </div>

          <div className="relative z-10">
            <MenuGrid />
            <Featured />
            <Chefs />
            <Testimonials />
          </div>
        </div>
      </main>
      <Footer />
      <OrderSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </div>
  );
}

export default App;

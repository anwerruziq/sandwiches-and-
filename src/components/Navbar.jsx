import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Apply blur effect to main content when menu is open
  useEffect(() => {
    const mainContent = document.querySelector('main');
    if (mainContent) {
      if (open) {
        mainContent.style.filter = 'blur(8px)';
        mainContent.style.transition = 'filter 0.3s ease';
        document.body.style.overflow = 'hidden';
      } else {
        mainContent.style.filter = 'none';
        document.body.style.overflow = '';
      }
    }
    return () => {
      if (mainContent) {
        mainContent.style.filter = 'none';
      }
      document.body.style.overflow = '';
    };
  }, [open]);

  const links = [
    { href: '#home', label: 'الرئيسية' },
    { href: '#featured', label: 'المميز' },
    { href: '#menu', label: 'القائمة' },
    { href: '#offers', label: 'العروض' },
    { href: '#testimonials', label: 'آراء العملاء' },
  ];

  const menuVariants = {
    closed: { opacity: 0, x: '100%', transition: { type: 'spring', stiffness: 300, damping: 30 } },
    opened: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } }
  };

  const navLinkClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setOpen(false);
  };

  return (
    <nav className={`w-full fixed top-0 z-[100] transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-lg h-16 shadow-2xl' : 'bg-transparent h-20'}`}>
      <div className="max-w-screen-xl mx-auto px-6 md:px-8 flex items-center justify-between h-full">
        {/* Logo */}
        <div className="flex items-center">
          <img src="/logo.png" alt="شطائر وفطائر" className={`transition-all duration-300 ${scrolled ? 'h-12' : 'h-[100px] mt-3'} w-auto`} />
        </div>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => navLinkClick(e, l.href)}
                className="text-gray-300 hover:text-orange-500 transition-all text-base font-bold relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-orange-500 transition-all group-hover:w-full"></span>
              </a>
            </li>
          ))}
          <li>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('openOrderSidebar'))}
              className="bg-orange-500 text-white px-6 py-2.5 rounded-2xl font-black text-sm hover:bg-orange-600 hover:scale-105 transition-all shadow-lg shadow-orange-500/20"
            >
              اطلب الآن
            </button>
          </li>
        </ul>

        {/* Mobile Hamburger Button */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setOpen(!open)}
            className="p-2.5 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 text-orange-500 text-xl"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xl z-[110]"
            />
            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="opened"
              exit="closed"
              className="fixed top-0 right-0 bottom-0 w-[280px] bg-[#0a0a0a]/95 backdrop-blur-2xl border-l border-white/10 z-[120] p-8"
            >
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-center mb-12">
                  <img src="/logo.png" alt="Logo" className="h-12 w-auto" />
                  <button onClick={() => setOpen(false)} className="text-gray-400 p-2"><FaTimes size={24} /></button>
                </div>

                <div className="flex flex-col gap-6">
                  {links.map((l, i) => (
                    <motion.a
                      key={l.href}
                      href={l.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0, transition: { delay: i * 0.1 } }}
                      onClick={(e) => navLinkClick(e, l.href)}
                      className="text-2xl font-black text-white hover:text-orange-500 transition-colors"
                    >
                      {l.label}
                    </motion.a>
                  ))}
                </div>

                <div className="mt-auto pt-8 border-t border-white/10">
                  <button
                    onClick={() => {
                      setOpen(false);
                      window.dispatchEvent(new CustomEvent('openOrderSidebar'));
                    }}
                    className="w-full bg-orange-500 text-white py-4 rounded-2xl font-black text-lg mb-4"
                  >
                    اطلب الآن
                  </button>
                  <p className="text-xs text-gray-500 text-center">أهلاً بكم في شطائر وفطائر</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

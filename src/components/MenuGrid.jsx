import React from 'react';
import { motion } from 'framer-motion';

const MenuGrid = () => {
  const menuItems = [
    { id: 1, name: 'برجر دجاج زنجر', price: '28 ريال', image: '/img/mainu (1).png' },
    { id: 2, name: 'تاكو دجاج مكسيكي', price: '22 ريال', image: '/img/mainu (2).png' },
    { id: 3, name: 'سمك مقلي وبطاطس', price: '35 ريال', image: '/img/mainu (3).png' },
    { id: 4, name: 'بطاطس بالجبنة', price: '18 ريال', image: '/img/mainu (4).png' },
    { id: 5, name: 'كاساديا دجاج', price: '26 ريال', image: '/img/mainu (5).png' },
    { id: 6, name: 'تاكو مقرمش', price: '24 ريال', image: '/img/mainu (6).png' },
    { id: 7, name: 'بيتزا بيبروني', price: '45 ريال', image: '/img/mainu (8).png' },
    { id: 8, name: 'ستريبس دجاج', price: '32 ريال', image: '/img/mainu (7).png' },
  ];

  return (
    <section id="menu" className="w-full py-24 bg-[#111111] text-white">
      <div className="max-w-screen-xl mx-auto px-6 md:px-8">
        <div className="flex flex-col items-center mb-16">
          <span className="text-orange-500 font-bold tracking-widest uppercase mb-2">قائمة الطعام</span>
          <h2 className="text-4xl md:text-5xl font-black text-center">اختر وجبتك المفضلة</h2>
          <div className="w-24 h-1 bg-orange-500 mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -10 }}
              className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:border-orange-500/50"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              <div className="p-6 text-center">
                <h3 className="text-xl font-bold mb-2 group-hover:text-orange-400 transition-colors">{item.name}</h3>
                <p className="text-orange-500 font-black text-2xl mb-6">{item.price}</p>
                <button
                  className="w-full bg-white/10 hover:bg-orange-500 text-white font-bold py-3 rounded-2xl transition-all duration-300 border border-white/10 hover:border-orange-500"
                  onClick={() => window.dispatchEvent(new CustomEvent('openOrderSidebar'))}
                >
                  اطلب الآن
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuGrid;

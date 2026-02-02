import React from 'react';
import { motion } from 'framer-motion';

const Featured = () => {
  const dishes = [
    { id: 1, title: 'بيتزا بيبروني عائلية', price: '45 ريال', description: 'بيتزا إيطالية بعجينة رقيقة محضرة في الفرن الحجري مع جبنة الموزاريلا الفاخرة.', image: '/img/mainu (8).png' },
    { id: 2, title: 'ستريبس دجاج مقرمش', price: '32 ريال', description: 'أصابع صدور دجاج متبلة ومقلية لتعطيك القرمشة المثالية مع صوص الباربيكيو.', image: '/img/mainu (7).png' },
    { id: 3, title: 'برجر زنجر سوبريم', price: '32 ريال', description: 'صدر دجاج مقرمش مع جبنة شيدر، خس طازج، وصوص الزنجر الحار.', image: '/img/mainu (1).png' },
  ];

  return (
    <section id="featured" className="w-full py-24 bg-[#0a0a0a] text-white overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-6 md:px-8">
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-orange-500 font-bold tracking-widest uppercase mb-2">الأكثر مبيعاً</span>
          <h2 className="text-4xl md:text-5xl font-black">أطباقنا المميزة</h2>
          <div className="w-24 h-1 bg-orange-500 mt-6 rounded-full"></div>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {dishes.map((dish) => (
            <motion.div
              key={dish.id}
              whileHover={{ y: -10 }}
              className="group flex flex-col items-center text-center bg-white/5 backdrop-blur-md rounded-[2.5rem] border border-white/5 p-8 transition-all duration-500 hover:border-orange-500/50 hover:bg-white/10"
            >
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-orange-500/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <img src={dish.image} alt={dish.title} className="relative z-10 w-48 h-48 object-contain transition-transform duration-700 group-hover:scale-110" />
              </div>

              <h3 className="text-2xl font-bold mb-3">{dish.title || dish.name}</h3>
              <p className="text-orange-500 font-black text-xl mb-4">{dish.price}</p>
              <p className="text-gray-400 text-sm mb-8 leading-relaxed">{dish.description}</p>

              <div className="flex gap-4 w-full">
                <button
                  className="flex-1 bg-orange-500 text-white font-bold py-3 rounded-2xl hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/20"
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

export default Featured;

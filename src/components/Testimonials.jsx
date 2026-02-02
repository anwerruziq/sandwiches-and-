import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteRight } from 'react-icons/fa';

const Testimonials = () => {
  const testimonials = [
    { id: 1, name: 'أحمد الفارسي', review: 'أفضل فطائر تذوقتها في الرياض! العجينة خفيفة جداً والحشوات طازجة ولذيذة. أنصح بشدة بتجربة وجبة التاكو.', image: '/img/mainu (1).png' },
    { id: 2, name: 'سارة القحطاني', review: 'التوصيل سريع جداً والأكل وصل ساخن ومقرمش. خدمة متميزة وجودة تستحق الإشادة. شكراً شطائر وفطائر!', image: '/img/mainu (2).png' },
    { id: 3, name: 'محمد العتيبي', review: 'تجربة رائعة بكل المقاييس. الديكور في المطعم جميل والخدمة سريعة جداً. البرجر بالجبن له نكهة خاصة لا تقاوم.', image: '/img/mainu (3).png' },
  ];

  return (
    <section id="testimonials" className="w-full py-24 bg-[#111111] text-white overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-6 md:px-8">
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-orange-500 font-bold tracking-widest uppercase mb-2">آراء عملائنا</span>
          <h2 className="text-4xl md:text-5xl font-black">ماذا يقولون عنا</h2>
          <div className="w-24 h-1 bg-orange-500 mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <motion.div
              key={t.id}
              whileHover={{ y: -10 }}
              className="relative bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem] shadow-2xl transition-all duration-300 hover:border-orange-500/30"
            >
              <FaQuoteRight className="text-4xl text-orange-500/20 absolute top-8 left-8" />

              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-orange-500 p-1">
                  <img src={t.image} alt={t.name} className="w-full h-full object-cover rounded-full" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{t.name}</h3>
                  <div className="flex text-orange-500 text-xs">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-gray-400 italic leading-relaxed relative z-10">"{t.review}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

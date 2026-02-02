import React from 'react';
import { motion } from 'framer-motion';

const Offers = () => {
  return (
    <section id="offers" className="w-full py-24 bg-[#0a0a0a] text-white overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-6 md:px-8">
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-orange-500 font-bold tracking-widest uppercase mb-2">عروض حصرية</span>
          <h2 className="text-4xl md:text-5xl font-black">استمتع بأقوى الخصومات</h2>
          <div className="w-24 h-1 bg-orange-500 mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative group overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-orange-600 to-orange-900 p-8 md:p-12 shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[80px] rounded-full -mr-20 -mt-20 group-hover:bg-white/20 transition-colors"></div>
            <div className="relative z-10 flex flex-col items-start h-full">
              <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-sm font-bold mb-4">عرض محدود</span>
              <h3 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">خصم 50% على<br />جميع أنواع البرجر</h3>
              <p className="text-white/80 mb-8 max-w-xs">هذا العرض ساري حتى نهاية الأسبوع الحالي فقط. لا تفوت الفرصة!</p>
              <button
                className="bg-white text-orange-600 font-black px-8 py-4 rounded-2xl hover:bg-orange-100 transition-colors shadow-xl"
                onClick={() => window.dispatchEvent(new CustomEvent('openOrderSidebar'))}
              >
                اطلب الآن
              </button>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative group overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-gray-800 to-black p-8 md:p-12 border border-white/5 shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 blur-[80px] rounded-full -mr-20 -mt-20 group-hover:bg-orange-500/20 transition-colors"></div>
            <div className="relative z-10 flex flex-col items-start h-full">
              <span className="bg-orange-500/20 backdrop-blur-md px-4 py-1 rounded-full text-orange-400 text-sm font-bold mb-4">وجبة التوفير</span>
              <h3 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">وجبة العائلة<br />مع خصم 30%</h3>
              <p className="text-gray-400 mb-8 max-w-xs">وجبة متكاملة لجميع أفراد العائلة بأفضل الأسعار وأعلى جودة.</p>
              <button
                className="bg-orange-500 text-white font-black px-8 py-4 rounded-2xl hover:bg-orange-600 transition-colors shadow-xl shadow-orange-500/20"
                onClick={() => window.dispatchEvent(new CustomEvent('openOrderSidebar'))}
              >
                احجز عرضك
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Offers;

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// إضافة صورة الخلفية
import fireBg from '../../public/backgraind.jpg';
import OrderSidebar from './OrderSidebar';

const Hero = () => {
  const slides = [
    { img: '/img/mainu (8).png', title: 'بيتزا بيبروني', desc: 'عجينة رقيقة ومقرمشة مغطاة بأجود أنواع البيبروني والجبنة السائحة.' },
    { img: '/img/mainu (7).png', title: 'ستريبس دجاج', desc: 'أصابع صدور الدجاج المقرمشة الذهبية تقدم مع البطاطس المقلية وصوص التغميس.' },
    { img: '/img/mainu (1).png', title: 'برجر زنجر', desc: 'صدر دجاج مقرمش مع جبنة شيدر، خس طازج، وصوص الزنجر الحار.' },
    { img: '/img/mainu (2).png', title: 'تاكو مكسيكي', desc: 'قطع دجاج متبلة مع صوص التاكو المميز وشرائح الخضار الطازجة.' },
  ];

  const [index, setIndex] = useState(0);
  const [showOrderSidebar, setShowOrderSidebar] = useState(false);

  useEffect(() => {
    window.heroSlideTimer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4000);
    return () => {
      if (window.heroSlideTimer) clearInterval(window.heroSlideTimer);
    };
  }, []);

  // حركة ظهور تدريجي للصورة والشادو
  const imgVariants = {
    enter: { opacity: 0, scale: 0.95, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
    center: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 } },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  };

  const shadowVariants = {
    enter: { opacity: 0, transition: { duration: 0.5 } },
    center: { opacity: 0.4, transition: { duration: 0.5, delay: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.3 } },
  };

  const textVariants = {
    enter: { opacity: 0, y: 20, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
    center: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <>
      <section
        id="home"
        className="w-full min-h-screen text-white flex flex-col lg:flex-row items-center relative pt-20 lg:pt-0 overflow-hidden"
        style={{
          backgroundImage: `url(${fireBg})`,
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundColor: '#18181b',
        }}
      >
        <div className="absolute inset-0 bg-black/40 z-0"></div>

        <div className="w-full px-4 sm:px-8 md:px-12 relative z-10 h-full flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          {/* Text Section */}
          <div className="flex flex-col items-start justify-center w-full lg:w-1/2 pt-10 lg:pt-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={index}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full"
              >
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-4">
                  {slides[index].title}
                </h1>
                <p className="text-lg sm:text-xl md:text-2xl text-gray-200 max-w-lg mb-8 leading-relaxed">
                  {slides[index].desc}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Static buttons - stopped sliding animation */}
            <div className="flex flex-wrap gap-4 mb-12">
              <button
                className="bg-orange-500 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg hover:bg-orange-600"
                onClick={() => setShowOrderSidebar(true)}
              >
                اطلب الآن
              </button>
              <button className="bg-white/10 backdrop-blur-md text-white px-8 py-3 rounded-full text-lg font-semibold border border-white/20 hover:bg-white/20">
                عرض القائمة
              </button>
            </div>

            {/* Thumbnails - Borderless & Enlarged */}
            <div className="flex gap-2 sm:gap-6 mt-6">
              {slides.map((slide, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setIndex(i);
                    if (window.heroSlideTimer) clearInterval(window.heroSlideTimer);
                    window.heroSlideTimer = setInterval(() => setIndex((prev) => (prev + 1) % slides.length), 4000);
                  }}
                  className={`relative transition-all duration-500 ${i === index ? 'scale-110 opacity-100' : 'opacity-40 hover:opacity-100 hover:scale-105'
                    }`}
                >
                  <img
                    src={slide.img}
                    alt={`Thumbnail ${i}`}
                    className="w-20 h-20 sm:w-28 sm:h-28 object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.3)]"
                  />
                  {i === index && (
                    <motion.div
                      layoutId="activeThumb"
                      className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-orange-500 rounded-full"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Main Image Section */}
          <div className="w-full lg:w-1/2 flex justify-center items-center relative h-[50vh] lg:h-[80vh]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slides[index].img}
                className="relative w-full h-full flex items-center justify-center"
                initial={{ opacity: 0, x: 100, rotate: 10, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  rotate: 0,
                  scale: 1,
                }}
                exit={{ opacity: 0, x: -100, rotate: -10, scale: 0.8 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 20,
                  duration: 0.8
                }}
              >
                {/* Floating Effect Wrapper */}
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 2, 0, -2, 0]
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="relative w-full h-full flex items-center justify-center"
                >
                  <img
                    src={slides[index].img}
                    alt={slides[index].title}
                    className="max-w-full max-h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-10"
                    style={{ filter: "drop-shadow(0px 10px 30px rgba(0,0,0,0.6))" }}
                  />

                  {/* Subtle Glow behind the image */}
                  <div className="absolute inset-0 bg-orange-500/10 blur-[100px] rounded-full z-0"></div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
      {/* نافذة جانبية للطلب */}
      {showOrderSidebar && (
        <OrderSidebar open={showOrderSidebar} onClose={() => setShowOrderSidebar(false)} />
      )}
    </>
  );
};

export default Hero;
import React, { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Lazy loading for images
const LazyImage = ({ src, alt, className, ...props }) => {
  const [imageSrc, setImageSrc] = React.useState(null);

  React.useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => setImageSrc(src);
  }, [src]);

  if (!imageSrc) {
    return <div className={`${className} bg-gray-200 animate-pulse`} {...props} />;
  }

  return <img src={imageSrc} alt={alt} className={className} loading="lazy" {...props} />;
};

const Hero = () => {
  const slides = [
    {
      img: '/img/mainu (1).png',
      title: 'برجر جبن',
      desc: 'برجر طازج مع صوص خاص ونكهات لا تقاوم.',
      // Use optimized image path if available
      optimizedImg: '/img/mainu (1)-optimized.webp'
    },
    {
      img: '/img/mainu (2).png',
      title: 'تاكو مطشط',
      desc: 'قطع لحم متبلة مع شرائح بيبروني المقرمشة.',
      optimizedImg: '/img/mainu (2)-optimized.webp'
    },
    {
      img: '/img/mainu (3).png',
      title: 'صحن مناقيش',
      desc: 'خيار نباتي مليء بالنكهات الصحية.',
      optimizedImg: '/img/mainu (3)-optimized.webp'
    },
    {
      img: '/img/mainu (4).png',
      title: '',
      desc: 'دجاج مشوي مع صوس باربكيو مدخن.',
      optimizedImg: '/img/mainu (4)-optimized.webp'
    },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4000);
    return () => clearInterval(timer);
  }, []);

  const imgVariants = {
    enter: { opacity: 0, x: 50, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
    center: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
  };

  const textVariants = {
    enter: { opacity: 0, y: 20, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
    center: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="home" className="w-full min-h-[70vh] lg:h-screen bg-gradient-to-b from-black to-gray-900 text-white flex items-center relative pt-16">
      <div className="w-full">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-8">

          {/* Left: slide-specific text (now animated per slide) */}
          <div className="text-center lg:text-left">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={index}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="mb-4"
              >
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-3">{slides[index].title}</h1>
                <p className="text-base sm:text-lg md:text-lg lg:text-xl text-gray-200 max-w-xl mx-auto lg:mx-0 mb-4">{slides[index].desc}</p>

                {/* Buttons are now part of the animated slide */}
                <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3">
                  <button className="w-full sm:w-auto bg-orange-500 text-white px-4 sm:px-6 py-2.5 rounded-lg shadow-md hover:bg-orange-600">اطلب الآن</button>
                  <button className="w-full sm:w-auto bg-gray-700 text-white px-4 sm:px-6 py-2.5 rounded-lg shadow-md hover:bg-gray-600">عرض القائمة</button>
                </div>

              </motion.div>
            </AnimatePresence>

            <div className="hidden sm:flex gap-3 mt-6 justify-center lg:justify-start">
              {slides.slice(0, 5).map((s, i) => (
                <Suspense key={i} fallback={<div className="w-12 sm:w-14 md:w-16 h-12 sm:h-14 md:h-16 bg-gray-200 animate-pulse rounded-full" />}>
                  <LazyImage
                    src={s.optimizedImg || s.img}
                    alt={`thumb-${i}`}
                    onClick={() => setIndex(i)}
                    className={`w-12 sm:w-14 md:w-16 h-12 sm:h-14 md:h-16 object-cover cursor-pointer rounded-full ${i === index ? 'ring-2 ring-orange-400' : ''}`}
                  />
                </Suspense>
              ))}
            </div>
          </div>

          {/* Right: image and caption */}
          <div className="relative flex justify-center">
            <div className="w-full max-w-full sm:max-w-lg md:max-w-xl lg:max-w-2xl">
              {/* Fixed-height container to prevent layout shift during image swaps */}
              <div className="relative w-full h-[28vh] sm:h-[36vh] md:h-[50vh] lg:h-[64vh] overflow-hidden rounded-xl">
                {/* Background image for slides (place your image at public/img/hero-bg.jpg) */}
                <div
                  className="absolute inset-0 z-[-10] pointer-events-none bg-center bg-cover"
                  style={{
                    backgroundImage: `linear-gradient(rgba(20,8,4,0.65), rgba(60,20,10,0.45)), url('/img/hero-bg.jpg')`,
                    backgroundBlendMode: 'overlay, normal',
                    filter: 'brightness(0.55) contrast(1.05)'
                  }}
                />

                {/* Smoke / steam background (translucent) */}
                <div className="absolute inset-0 z-0 pointer-events-none opacity-90 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 800 400" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <filter id="blur" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="40" />
                      </filter>
                    </defs>
                    <g filter="url(#blur)" opacity="0.45">
                      <ellipse cx="25%" cy="45%" rx="220" ry="90" fill="rgba(255,160,50,0.08)" />
                      <ellipse cx="65%" cy="55%" rx="260" ry="110" fill="rgba(255,255,255,0.05)" />
                      <ellipse cx="50%" cy="35%" rx="180" ry="70" fill="rgba(255,140,40,0.06)" />
                    </g>
                  </svg>
                </div>

                <AnimatePresence initial={false} mode="wait">
                  <motion.div
                    key={index}
                    variants={imgVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0 z-10 m-auto w-full h-full flex items-center justify-center"
                  >
                    {/* Shadow under the plate - synchronized with image animation */}
                    <motion.div
                      className="absolute bottom-[8%] left-1/2 -translate-x-1/2 w-[60%] h-[30px] sm:h-[40px] md:h-[50px] z-0"
                      initial={{ opacity: 0, scaleX: 0.5 }}
                      animate={{ opacity: 1, scaleX: 1 }}
                      exit={{ opacity: 0, scaleX: 0.5 }}
                      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div
                        className="w-full h-full rounded-[100%]"
                        style={{
                          background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.25) 40%, transparent 70%)',
                          filter: 'blur(8px)',
                        }}
                      />
                    </motion.div>

                    <Suspense fallback={<div className="bg-gray-200 w-full h-full animate-pulse" />}>
                      <LazyImage
                        src={slides[index].optimizedImg || slides[index].img}
                        alt={slides[index].title}
                        className="w-full h-full object-contain relative z-10"
                      />
                    </Suspense>
                  </motion.div>
                </AnimatePresence>

                <div className="absolute -top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold z-20">50% خصم</div>

                <button onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)} className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-black bg-opacity-40 text-white p-2 rounded-full z-20">❮</button>
                <button onClick={() => setIndex((i) => (i + 1) % slides.length)} className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-black bg-opacity-40 text-white p-2 rounded-full z-20">❯</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
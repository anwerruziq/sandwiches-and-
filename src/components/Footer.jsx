import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaWhatsapp, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="w-full bg-[#111111] text-white pt-16 pb-8 border-t border-white/5">
      <div className="max-w-screen-xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand Section */}
          <div className="flex flex-col gap-6 items-start">
            <div className="bg-white/5 p-2 rounded-2xl border border-white/5 backdrop-blur-sm">
              <img src="/logo.png" alt="شطائر وفطائر" className="h-24 w-auto object-contain" />
            </div>
            <p className="text-gray-400 leading-relaxed text-sm max-w-xs pr-2 border-r-2 border-orange-500/30">
              نقدم لكم أجود أنواع الفطائر والشطائر الطازجة المحضرة بكل حب وعناية. مذاق أصيل وجودة عالمية في كل لقمة.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-orange-500 transition-colors">
                <FaFacebook className="text-lg" />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-orange-500 transition-colors">
                <FaInstagram className="text-lg" />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-orange-500 transition-colors">
                <FaWhatsapp className="text-lg" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-r-4 border-orange-500 pr-4">روابط سريعة</h4>
            <ul className="flex flex-col gap-4 text-gray-400">
              <li><a href="#home" className="hover:text-orange-500 transition-colors pr-0 hover:pr-2">الرئيسية</a></li>
              <li><a href="#menu" className="hover:text-orange-500 transition-colors pr-0 hover:pr-2">قائمة الطعام</a></li>
              <li><a href="#offers" className="hover:text-orange-500 transition-colors pr-0 hover:pr-2">العروض والخصومات</a></li>
              <li><a href="#testimonials" className="hover:text-orange-500 transition-colors pr-0 hover:pr-2">آراء العملاء</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-r-4 border-orange-500 pr-4">تواصـل معنا</h4>
            <ul className="flex flex-col gap-4 text-gray-400">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-orange-500 mt-1" />
                <span>المملكة العربية السعودية، الرياض، شارع التحلية</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-orange-500" />
                <span dir="ltr">+966 50 000 0000</span>
              </li>
              <li className="flex items-center gap-3">
                <FaWhatsapp className="text-orange-500" />
                <span dir="ltr">+966 50 111 1111</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Working Hours */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-r-4 border-orange-500 pr-4">أوقات العمـل</h4>
            <ul className="flex flex-col gap-4 text-gray-400">
              <li className="flex justify-between items-center border-b border-white/5 pb-2">
                <span>السبت - الخميس:</span>
                <span className="text-orange-400">11 ص - 12 م</span>
              </li>
              <li className="flex justify-between items-center">
                <span>الجمعة:</span>
                <span className="text-orange-400">4 م - 1 ص</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} شطائر وفطائر. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


import React from 'react';
import { SITE_CONFIG } from '../config';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              {SITE_CONFIG.logoUrl ? (
                <img src={SITE_CONFIG.logoUrl} alt={SITE_CONFIG.name} className="h-12 w-auto object-contain brightness-0 invert" />
              ) : (
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg font-cairo">أ</div>
              )}
              <span className="text-2xl font-bold font-cairo">{SITE_CONFIG.name}</span>
            </div>
            <p className="text-gray-400 font-tajawal leading-relaxed mb-6">
              نهدف إلى تمكين عقول طلابنا بمهارات القرن الحادي والعشرين مع الحفاظ على قيمنا العربية والإسلامية الأصيلة.
            </p>
            
            {/* Social Icons in Footer */}
            <div className="flex gap-4">
              <a 
                href="https://www.facebook.com/Alamal.Private.School" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-300"
                title="فيسبوك"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3l-.5 3h-2.5v6.8c4.56-.93 8-4.96 8-9.8z"/>
                </svg>
              </a>
              <a 
                href="https://www.instagram.com/alamal.aps/?hl=en" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-600 transition-colors duration-300"
                title="إنستغرام"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6 font-cairo">روابط سريعة</h4>
            <ul className="space-y-4 font-tajawal text-gray-400">
              <li><a href="#home" className="hover:text-blue-400 transition-colors">الرئيسية</a></li>
              <li><a href="#about" className="hover:text-blue-400 transition-colors">عن المدرسة</a></li>
              <li><a href="#stages" className="hover:text-blue-400 transition-colors">المراحل الدراسية</a></li>
              <li><a href="#contact" className="hover:text-blue-400 transition-colors">اتصل بنا</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6 font-cairo">المراحل الدراسية</h4>
            <ul className="space-y-4 font-tajawal text-gray-400">
              <li>مرحلة التمهيدي</li>
              <li>المرحلة الابتدائية</li>
              <li>المرحلة الإعدادية</li>
              <li>المرحلة الثانوية</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6 font-cairo">النشرة البريدية</h4>
            <p className="text-gray-400 font-tajawal text-sm mb-4">اشترك لتصلك أحدث أخبارنا وفعالياتنا المدرسية.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="بريدك الإلكتروني" 
                className="bg-gray-800 border-none rounded-r-xl px-4 py-3 w-full focus:ring-1 focus:ring-blue-500 font-tajawal"
              />
              <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-l-xl font-bold transition-colors font-tajawal">انضم</button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-10 text-center text-gray-500 font-tajawal text-sm">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. جميع الحقوق محفوظة.</p>
          <p className="mt-2 text-gray-600 italic">تم التصميم بكل حب لمستقبل أبنائنا.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

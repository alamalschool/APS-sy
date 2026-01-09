
import React, { useState } from 'react';
import { SITE_CONFIG } from '../config';

const Contact: React.FC = () => {
  const schoolMapUrl = SITE_CONFIG.contact.mapLink;
  const [formData, setFormData] = useState({
    name: '',
    phone: ''
  });

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    
    // الرقم الجديد المستخرج من الرابط الذي زودتنا به
    const schoolWhatsApp = "963944427534";
    
    // تجهيز الرسالة التلقائية
    const message = `مرحباً مدرسة الأمل الخاصة،\n\nأود الاستفسار عن بعض التفاصيل.\n\nالاسم: ${formData.name}\nرقم الجوال: ${formData.phone}`;
    const encodedMessage = encodeURIComponent(message);
    
    // استخدام صيغة الرابط المطلوبة
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${schoolWhatsApp}&text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-blue-900 rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
        {/* Contact Info */}
        <div className="lg:w-1/3 p-12 bg-blue-800 text-white">
          <h3 className="text-3xl font-bold mb-8">معلومات الاتصال</h3>
          <p className="text-blue-100 mb-12 font-tajawal text-sm leading-relaxed">
            يسعدنا دائماً تواصلكم معنا. فريقنا جاهز للرد على جميع استفساراتكم ومساعدتكم في عملية التسجيل.
          </p>
          
          <div className="space-y-8">
            <div className="flex gap-4 items-start">
              <span className="text-2xl">📍</span>
              <div>
                <h4 className="font-bold mb-1">العنوان</h4>
                <p className="text-blue-100 font-tajawal text-sm mb-3">{SITE_CONFIG.contact.address}</p>
                <a 
                  href={schoolMapUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-xs font-bold transition-all border border-white/10"
                >
                  فتح في خرائط جوجل ↗
                </a>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <span className="text-2xl">📞</span>
              <div>
                <h4 className="font-bold mb-1">الهاتف / واتساب</h4>
                <p className="text-blue-100 font-tajawal text-sm" dir="ltr">{SITE_CONFIG.contact.phone}</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <span className="text-2xl">✉️</span>
              <div>
                <h4 className="font-bold mb-1">البريد الإلكتروني</h4>
                <p className="text-blue-100 font-tajawal text-sm">{SITE_CONFIG.contact.email}</p>
              </div>
            </div>
          </div>

          <div className="mt-16 flex gap-4">
            {/* Facebook Link */}
            <a 
              href="https://www.facebook.com/Alamal.Private.School" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all duration-300 group shadow-lg"
              aria-label="Facebook"
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3l-.5 3h-2.5v6.8c4.56-.93 8-4.96 8-9.8z"/>
              </svg>
            </a>
            {/* Instagram Link */}
            <a 
              href="https://www.instagram.com/alamal.aps/?hl=en" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-600 transition-all duration-300 group shadow-lg"
              aria-label="Instagram"
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Form & Map Preview */}
        <div className="lg:w-2/3 p-12 bg-white">
          <div className="flex flex-col h-full">
            <div className="mb-10">
              <h3 className="text-3xl font-bold text-gray-900 mb-6 font-cairo">أرسل لنا رسالة</h3>
              <form className="space-y-6" onSubmit={handleWhatsAppSend}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 font-tajawal">الاسم بالكامل</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="أدخل اسمك هنا" 
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-tajawal"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 font-tajawal">رقم الجوال</label>
                    <input 
                      type="tel" 
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="09xxxxxxxx" 
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-tajawal text-left"
                      dir="ltr"
                    />
                  </div>
                </div>
                <button 
                  type="submit"
                  className="w-full py-5 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-green-200 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-3 font-tajawal"
                >
                  <span>مراسلة الإدارة عبر واتساب</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </button>
              </form>
            </div>

            <div className="flex-grow">
              <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2 font-tajawal">
                <span>📍 موقعنا على الخريطة</span>
              </h4>
              <div className="relative h-64 w-full rounded-3xl overflow-hidden border-4 border-gray-50 shadow-inner group">
                <img 
                  src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2033&auto=format&fit=crop" 
                  alt="Map Placeholder" 
                  className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-blue-900/40 backdrop-blur-[2px]">
                   <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl animate-bounce mb-4">
                     <span className="text-3xl">📍</span>
                   </div>
                   <a 
                    href={schoolMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white text-blue-900 px-6 py-3 rounded-full font-bold shadow-lg hover:bg-blue-50 transition-colors font-tajawal"
                   >
                     عرض الموقع التفاعلي
                   </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

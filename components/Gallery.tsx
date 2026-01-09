
import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    { url: 'https://i.ibb.co/27d4NWg7/Smart-Select-20250802-121404-Facebook.png', title: 'مسرح المدرسة ' },
    { url: 'https://i.ibb.co/F4Ct4cdw/FB-IMG-1754136870112.jpg', title: 'المختبر العلمي' },
    { url: 'https://i.ibb.co/JW8twTWL/Smart-Select-20250802-121533-Facebook.png', title: 'مسبح المدرسة' },
    { url: 'https://i.ibb.co/gb94yfQH/Screenshot-2026-01-10-023640.png', title: 'المكتبة المركزية' },
    { url: 'https://i.ibb.co/b5nwh2Td/Smart-Select-20250802-121621-Facebook.png', title: 'ملعب المدرسة ' },
    { url: 'https://i.ibb.co/gCsy65h/513828948-24412614195012142-8186576962284695576-n.jpg', title: 'الكادر التدريسي ' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4">معرضنا</h2>
        <h3 className="text-4xl font-bold text-gray-900">جولة داخل الحرم المدرسي</h3>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {images.map((img, index) => (
          <div key={index} className="relative group overflow-hidden rounded-2xl break-inside-avoid">
            <img src={img.url} alt={img.title} className="w-full hover:scale-105 transition-all duration-300" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white font-bold text-lg">{img.title}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;

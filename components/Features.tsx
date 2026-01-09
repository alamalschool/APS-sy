
import React from 'react';
import { Feature } from '../types';

const Features: React.FC = () => {
  const features: Feature[] = [
    {
      title: "تعليم ذكي",
      description: "استخدام أحدث الوسائل التكنولوجية وأجهزة إسقاط في كافة الصفوف الدراسية.",
      icon: "💻"
    },
    {
      title: "بيئة آمنة",
      description: "نظام مراقبة متكامل وأفراد مخصصين لضمان سلامة جميع الطلاب.",
      icon: "🛡️"
    },
    {
      title: "أنشطة متنوعة",
      description: "برامج رياضية وفنية وموسيقية تساعد على اكتشاف وتنمية مواهب الطلاب.",
      icon: "🎨"
    },
    {
      title: "مدرسون متميزون",
      description: "نخبة من أفضل المعلمين والمعلمات ذوي الخبرة والكفاءة العالية.",
      icon: "👨‍🏫"
    },
    {
      title: "ملاعب حديثة",
      description: "مرافق رياضية متطورة تشمل ملاعب كرة قدم وسلة ومساحات للعب الحر وغيرها الكثير...",
      icon: "⚽"
    },
    {
      title: "تواصل مستمر",
      description: "مجموعات خاصة لأولياء الأمور لمتابعة أخبار أبنائهم وسلوكهم يومياً .",
      icon: "📱"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4">لماذا نحن؟</h2>
        <h3 className="text-4xl font-bold text-gray-900">مميزات تجعلنا خيارك الأول</h3>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="bg-white p-8 rounded-3xl border border-blue-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 group"
          >
            <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform">
              {feature.icon}
            </div>
            <h4 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h4>
            <p className="text-gray-600 font-tajawal leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;

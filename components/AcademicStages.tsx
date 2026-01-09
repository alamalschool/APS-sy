
import React from 'react';
import { AcademicStage } from '../types';

const AcademicStages: React.FC = () => {
  const stages: AcademicStage[] = [
    {
      title: "مرحلة التمهيدي",
      age: "4 - 5 سنوات",
      description: "نركز على التعلم من خلال اللعب وتطوير المهارات الاجتماعية واللغوية الأساسية.",
      image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=1972&auto=format&fit=crop"
    },
    {
      title: "المرحلة الابتدائية",
      age: "6 - 11 سنة",
      description: "تأسيس قوي في اللغة العربية والإنجليزية والعلوم والرياضيات مع تعزيز التفكير النقدي.",
      image: "https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=2072&auto=format&fit=crop"
    },
    {
      title: "المرحلة الإعدادية",
      age: "12 - 14 سنة",
      description: "تحضير الطلاب للمرحلة الثانوية مع التركيز على مهارات البحث العلمي والقيادة الشخصية.",
      image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "المرحلة الثانوية",
      age: "15 - 18 سنة",
      description: "إعداد مكثف للمرحلة الجامعية مع مسارات تخصصية متطورة تضمن التميز الأكاديمي والمهني.",
      /* 
         تغيير صورة المرحلة الثانوية من هنا:
         استبدل الرابط أدناه برابط صورتك الجديدة
      */
      image: "https://www.brookings.edu/wp-content/uploads/2023/04/shutterstock_658847998.jpg?resize=2000,1334"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4">برامجنا</h2>
          <h3 className="text-4xl font-bold text-gray-900">المراحل الدراسية</h3>
        </div>
        <p className="max-w-md text-gray-500 font-tajawal">
          نقدم برامج تعليمية متكاملة مصممة خصيصاً لتناسب الاحتياجات التنموية لكل مرحلة عمرية.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stages.map((stage, index) => (
          <div key={index} className="group relative overflow-hidden rounded-3xl shadow-lg h-[400px]">
            <img 
              src={stage.image} 
              alt={stage.title} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/40 to-transparent"></div>
            <div className="absolute bottom-0 p-8 text-white">
              <span className="inline-block py-1 px-3 bg-blue-500/80 rounded-full text-xs font-bold mb-3">{stage.age}</span>
              <h4 className="text-2xl font-bold mb-3">{stage.title}</h4>
              <p className="text-blue-100 font-tajawal text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {stage.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AcademicStages;

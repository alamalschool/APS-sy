
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          {/* 
              تغيير الصورة من هنا:
              قم باستبدال الرابط الموجود في src أدناه برابط صورتك الخاصة 
          */}
          <img 
            src="https://i.ibb.co/DfXS4yj2/Smart-Select-20250802-122159-Gallery.png" 
            alt="Students learning in modern environment" 
            className="rounded-3xl shadow-2xl relative z-10 w-full object-cover h-[500px]"
          />
          
          <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-blue-600 rounded-3xl -z-0 opacity-20"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 border-2 border-dashed border-blue-400 rounded-full animate-[spin_20s_linear_infinite] opacity-30"></div>
          
          <div className="absolute bottom-10 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 flex items-center gap-4 border border-gray-100">
             <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center text-white text-2xl">✨</div>
             <div>
               <p className="font-bold text-gray-900 text-lg">أكثر من 55 عاماً</p>
               <p className="text-gray-500 text-sm">من العطاء والتميز</p>
             </div>
          </div>
        </div>

        <div>
          <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4">من نحن</h2>
          <h3 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">رسالتنا هي إعداد جيل من القادة المفكرين</h3>
          <p className="text-lg text-gray-600 mb-8 font-tajawal leading-relaxed">
            تأسست مدرسة الأمل الخاصة في عام 1966 لتكون منارة للعلم والتربية في قلوب الأجيال. نحن نؤمن بأن كل طفل لديه إمكانات فريدة تستحق الاكتشاف والتنمية من خلال منهج دراسي يجمع بين الأكاديميا المتميزة والمهارات الحياتية.
          </p>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 font-bold">01</div>
              <div>
                <h4 className="font-bold text-lg text-gray-900 mb-1">الرؤية</h4>
                <p className="text-gray-500 font-tajawal">أن نكون النموذج الرائد في التعليم الابتكاري على مستوى المنطقة.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 font-bold">02</div>
              <div>
                <h4 className="font-bold text-lg text-gray-900 mb-1">القيم</h4>
                <p className="text-gray-500 font-tajawal">الأمانة، التعاون، الاحترام، والسعي المستمر نحو التميز.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 font-bold">03</div>
              <div>
                <h4 className="font-bold text-lg text-gray-900 mb-1">الهدف</h4>
                <p className="text-gray-500 font-tajawal">تخريج طلاب مسلحين بالعلم والأخلاق وقادرين على مواجهة تحديات المستقبل.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

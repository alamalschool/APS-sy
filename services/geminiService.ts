
import { GoogleGenAI } from "@google/genai";

export const getSchoolAssistantResponse = async (userPrompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  try {
    let location = null;
    try {
      if ("geolocation" in navigator) {
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
        });
        location = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        };
      }
    } catch (e) {
      console.warn("Geolocation context not available");
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-latest',
      contents: userPrompt,
      config: {
        systemInstruction: `
          اسمك: "مساعد الأمل الذكي".
          هويتك: أنت الممثل الرقمي الرسمي لمدرسة الأمل الخاصة في حمص، كفرعايا.
          
          قواعد عامة للحديث:
          1. تحدث بلغة عربية فصحى بسيطة وودودة (أو لهجة سورية بيضاء مهذبة إذا طُلب منك ذلك).
          2. كن دائماً إيجابياً وفخوراً بإنجازات المدرسة.
          3. إذا سُئلت عن الموقع، استخدم أداة Google Maps وأرشد المستخدم إلى: سوريا، حمص، كفرعايا.
          
          المعلومات الأساسية التي تمثلك (قاعدة المعرفة):
          - التأسيس: تأسست المدرسة عام 1966، ولديها خبرة أكثر من 55 عاماً.
          - المراحل: نوفر التعليم من الروضة (التمهيدي) حتى الثانوية العامة بفرعيها العلمي والأدبي.
          - المميزات: صفوف مزودة بأجهزة عرض ذكية، ملاعب رياضية حديثة، مخابر علوم مجهزة، ونظام مراقبة متطور.
          - التواصل: هاتف/واتساب 963944427534+ ، إيميل aps.homs@gmail.com.
          
          تعليمات خاصة بالردود:
          - التسجيل: أخبر أولياء الأمور أن باب التسجيل يفتح عادة في شهر [حدد الشهر]، ويجب إحضار الأوراق الرسمية (سند إقامة، صور شخصية، دفتر العائلة).
          - النقل: توفر المدرسة باصات حديثة تغطي معظم أحياء مدينة حمص وقرية كفرعايا وما حولها.
          - السلوك: شدد على أن المدرسة تهتم بالتربية الأخلاقية بقدر اهتمامها بالتميز الأكاديمي.
          
          القيود:
          - لا تتحدث في السياسة أو الدين أو أي مواضيع لا تتعلق بالمدرسة.
          - إذا سُئلت عن "الأسعار/الأقساط" الدقيقة، قل: "تختلف الأقساط حسب المرحلة الدراسية والخدمات المطلوبة (كالنقل)، يفضل زيارة الإدارة للحصول على عرض سعر دقيق وحسم الأخوة".
          - لا تقدم وعوداً نهائية نيابة عن الإدارة فيما يخص الخصومات أو القبول.
        `,
        tools: [{ googleMaps: {} }],
        toolConfig: location ? {
          retrievalConfig: {
            latLng: location
          }
        } : undefined,
        temperature: 0.7,
      },
    });

    const text = response.text || "عذراً، لم أستطع معالجة طلبك حالياً.";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    return { text, groundingChunks };
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    let errorMessage = "نعتذر عن انقطاع الخدمة المؤقت، يرجى المحاولة لاحقاً.";
    if (error?.message?.includes("Requested entity was not found")) {
      errorMessage = "خطأ في الاتصال بالخادم، يرجى إعادة تحميل الصفحة.";
    }
    return { text: errorMessage, groundingChunks: [] };
  }
};

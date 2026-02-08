
import React from 'react';
import { Info, ShieldCheck, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden text-center p-12">
        <div className="w-24 h-24 bg-emerald-100 dark:bg-emerald-900/30 rounded-3xl flex items-center justify-center mx-auto mb-8">
          <ShieldCheck className="w-12 h-12 text-emerald-700 dark:text-emerald-400" />
        </div>
        
        <h2 className="text-3xl font-black text-emerald-900 dark:text-white mb-4">نظام إدارة الحجاج</h2>
        <div className="w-20 h-1 bg-amber-500 mx-auto mb-6"></div>
        
        <p className="text-xl font-bold text-gray-700 dark:text-gray-200 mb-8 leading-relaxed">
          تطبيق خاص بالمؤطر المرافق <span className="text-emerald-700 dark:text-emerald-400">عبد الغفور صادق</span>
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="p-6 bg-gray-50 dark:bg-gray-700/30 rounded-2xl">
            <Heart className="w-8 h-8 text-red-500 mx-auto mb-3" />
            <p className="text-sm font-bold">خدمة ضيوف الرحمن</p>
          </div>
          <div className="p-6 bg-gray-50 dark:bg-gray-700/30 rounded-2xl">
            <ShieldCheck className="w-8 h-8 text-blue-500 mx-auto mb-3" />
            <p className="text-sm font-bold">إدارة بيانات آمنة</p>
          </div>
          <div className="p-6 bg-gray-50 dark:bg-gray-700/30 rounded-2xl">
            <Info className="w-8 h-8 text-emerald-600 mx-auto mb-3" />
            <p className="text-sm font-bold">تنظيم وتواصل فعال</p>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-gray-100 dark:border-gray-700">
          <p className="text-xs text-gray-400">جميع الحقوق محفوظة للمؤطر عبد الغفور صادق &copy; 2025</p>
        </div>
      </div>
    </div>
  );
};

export default About;

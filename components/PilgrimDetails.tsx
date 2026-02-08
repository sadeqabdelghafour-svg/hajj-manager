
import React from 'react';
import { ChevronRight, Printer, Edit, Trash2, Phone, MapPin, User, Calendar, FileText, Briefcase, Heart, Building, Hotel, Map as MapIcon, FileDown } from 'lucide-react';
import { Pilgrim } from '../types';

interface PilgrimDetailsProps {
  pilgrim: Pilgrim;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const PilgrimDetails: React.FC<PilgrimDetailsProps> = ({ pilgrim, onBack, onEdit, onDelete }) => {
  const handlePrint = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const originalTitle = document.title;
    document.title = `استمارة_الحاج_${pilgrim.fullName}`;
    window.print();
    document.title = originalTitle;
  };

  const DetailRow = ({ icon: Icon, label, value, colorClass = "text-gray-900 dark:text-white" }: any) => (
    <div className="flex items-start gap-4 p-4 border-b border-gray-50 dark:border-gray-700/50 last:border-0 print:p-3">
      <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center shrink-0 no-print">
        <Icon size={18} className="text-emerald-700 dark:text-emerald-400" />
      </div>
      <div>
        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-0.5">{label}</p>
        <p className={`font-bold text-sm ${colorClass}`}>{value || 'غير متوفر'}</p>
      </div>
    </div>
  );

  return (
    <div className="animate-fade-in space-y-6 pb-12 print:pb-0 print:m-0">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 no-print">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-emerald-700 transition-colors font-bold cursor-pointer"
        >
          <ChevronRight size={20} />
          العودة للقائمة
        </button>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button 
            type="button"
            onClick={handlePrint}
            className="flex-1 md:flex-none bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-red-500 px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 text-red-600 shadow-sm transition-all cursor-pointer active:scale-95"
          >
            <FileDown size={20} />
            تصدير PDF
          </button>
          <button 
            type="button"
            onClick={handlePrint}
            className="flex-1 md:flex-none bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-blue-500 px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 text-blue-600 shadow-sm transition-all cursor-pointer active:scale-95"
          >
            <Printer size={20} />
            طباعة الاستمارة
          </button>
          <button 
            onClick={onEdit}
            className="flex-1 md:flex-none bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-amber-600/20 transition-all cursor-pointer active:scale-95"
          >
            <Edit size={20} />
            تعديل
          </button>
          <button 
            onClick={onDelete}
            className="p-2.5 bg-red-100 text-red-600 hover:bg-red-200 rounded-xl transition-all cursor-pointer active:scale-95"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden print:shadow-none print:border-none print:bg-white print:text-black print:rounded-none print:w-full">
        {/* Header - Formal */}
        <div className="bg-white dark:bg-gray-800 p-8 text-gray-900 dark:text-white flex justify-between items-start border-b-2 border-emerald-800 print:p-8 print:border-b-4">
          <div className="flex items-center gap-6">
             <div className="relative">
               <div className="w-32 h-40 bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden border-2 border-emerald-800/20 flex items-center justify-center">
                 {pilgrim.photo ? (
                   <img src={pilgrim.photo} className="w-full h-full object-cover" />
                 ) : (
                   <User size={64} className="text-gray-200" />
                 )}
               </div>
             </div>
             <div>
               <h1 className="text-3xl font-black text-emerald-900 dark:text-white">{pilgrim.fullName}</h1>
               <div className="flex gap-4 mt-3 text-gray-500">
                 <p className="flex items-center gap-1.5 text-sm font-bold"><FileText size={16} className="no-print" /> {pilgrim.nationalId}</p>
                 <p className="flex items-center gap-1.5 text-sm font-bold"><Calendar size={16} className="no-print" /> {pilgrim.age} سنة</p>
                 <p className="flex items-center gap-1.5 text-sm font-bold"><Building size={16} className="no-print" /> المقاطعة {pilgrim.district}</p>
               </div>
               <div className="mt-4 inline-flex items-center gap-3 px-4 py-1.5 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-100 dark:border-emerald-800 print:bg-white print:border-gray-200">
                  <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-400">المؤطر المرافق:</span>
                  <span className="text-sm font-bold text-gray-700 dark:text-gray-200">عبد الغفور صادق</span>
               </div>
             </div>
          </div>
          <div className="text-left text-center">
            <div className="border-2 border-emerald-800 p-3 rounded-xl print:border-4">
               <p className="text-[10px] font-black text-gray-400 mb-1 uppercase tracking-widest">رقم الترتيب</p>
               <p className="text-3xl font-black text-emerald-800">#{pilgrim.serialNumber}</p>
            </div>
          </div>
        </div>

        {/* Content Details */}
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 print:p-8 print:gap-6 print:grid-cols-2 text-right">
           <div className="space-y-2">
             <h3 className="text-xs font-black text-emerald-800 dark:text-emerald-400 mb-4 px-4 py-1 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg inline-block uppercase print:bg-white print:border print:border-gray-200">الهوية</h3>
             <DetailRow icon={FileText} label="رقم الجواز" value={pilgrim.passportNumber} />
             <DetailRow icon={MapPin} label="العنوان" value={pilgrim.address} />
             <DetailRow icon={Phone} label="الهاتف" value={pilgrim.phone} />
           </div>

           <div className="space-y-2">
             <h3 className="text-xs font-black text-emerald-800 dark:text-emerald-400 mb-4 px-4 py-1 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg inline-block uppercase print:bg-white print:border print:border-gray-200">الطوارئ والمرافق</h3>
             <DetailRow icon={User} label="قريب الحاج" value={pilgrim.relativeName} />
             <DetailRow icon={Heart} label="نوع القرابة" value={pilgrim.relativeRelation} />
             <DetailRow icon={Phone} label="هاتف القريب" value={pilgrim.relativePhone} />
             <DetailRow icon={Briefcase} label="نوع الرفيق" value={pilgrim.companionType} />
           </div>

           <div className="space-y-2">
             <h3 className="text-xs font-black text-emerald-800 dark:text-emerald-400 mb-4 px-4 py-1 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg inline-block uppercase print:bg-white print:border print:border-gray-200">الوضعية الإدارية</h3>
             <DetailRow icon={User} label="المستوى الدراسي" value={pilgrim.educationLevel} />
             <DetailRow 
              icon={Heart} 
              label="الحالة المالية" 
              value={pilgrim.paymentStatus === 'نعم' ? 'تم الأداء' : 'لم يتم الأداء'} 
              colorClass={pilgrim.paymentStatus === 'نعم' ? 'text-emerald-600' : 'text-red-600'}
             />
             <DetailRow icon={Phone} label="التواصل" value={pilgrim.communicationStatus} />
           </div>

           <div className="space-y-2 md:col-span-1">
             <h3 className="text-xs font-black text-emerald-800 dark:text-emerald-400 mb-4 px-4 py-1 bg-emerald-100 dark:bg-emerald-900/20 rounded-lg inline-block uppercase print:bg-white print:border print:border-gray-200">سكن المدينة المنورة</h3>
             <DetailRow icon={Hotel} label="الفندق" value={pilgrim.medinaHotel} />
             <DetailRow icon={Building} label="الطابق" value={pilgrim.medinaFloor} />
             <DetailRow icon={Building} label="رقم الغرفة" value={pilgrim.medinaRoom} />
           </div>

           <div className="space-y-2 md:col-span-1">
             <h3 className="text-xs font-black text-amber-800 dark:text-amber-400 mb-4 px-4 py-1 bg-amber-100 dark:bg-amber-900/20 rounded-lg inline-block uppercase print:bg-white print:border print:border-gray-200">سكن مكة المكرمة</h3>
             <DetailRow icon={Hotel} label="الفندق" value={pilgrim.meccaHotel} />
             <DetailRow icon={Building} label="الطابق" value={pilgrim.meccaFloor} />
             <DetailRow icon={Building} label="رقم الغرفة" value={pilgrim.meccaRoom} />
           </div>

           <div className="md:col-span-2 lg:col-span-3 mt-4 print:mt-6 print:col-span-2">
             <h3 className="text-xs font-black text-gray-800 dark:text-gray-400 mb-4 px-4 py-1 bg-gray-100 dark:bg-gray-700/50 rounded-lg inline-block uppercase print:bg-white print:border print:border-gray-200">ملاحظات عامة</h3>
             <div className="p-6 bg-gray-50 dark:bg-gray-700/30 rounded-2xl min-h-[120px] text-sm leading-relaxed whitespace-pre-wrap border border-gray-100 dark:border-gray-700 print:p-6 print:min-h-[150px] print:bg-white print:border-gray-300">
               {pilgrim.notes || 'لا توجد ملاحظات إضافية مسجلة.'}
             </div>
           </div>
        </div>
        
        <div className="hidden print:block p-10 mt-12 border-t-4 border-emerald-800">
          <div className="grid grid-cols-2 gap-24">
            <div className="space-y-20">
              <p className="font-bold text-lg text-center">توقيع الحاج (ة)</p>
              <div className="w-full h-px bg-gray-400"></div>
            </div>
            <div className="space-y-20">
              <div className="text-center">
                <p className="font-bold text-lg">توقيع المؤطر المرافق</p>
                <p className="font-bold text-lg mt-2 text-emerald-800">عبد الغفور صادق</p>
              </div>
              <div className="w-full h-px bg-gray-400"></div>
            </div>
          </div>
        </div>

        <div className="p-8 border-t border-gray-50 dark:border-gray-700 text-center no-print">
           <p className="text-[10px] font-bold text-gray-400">توقيع المؤطر المرافق عبد الغفور صادق</p>
        </div>
      </div>
    </div>
  );
};

export default PilgrimDetails;

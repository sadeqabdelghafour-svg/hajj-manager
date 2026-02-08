
import React, { useState } from 'react';
import { Search, Edit, Trash2, Eye, Download, UserCircle, Printer, FileDown } from 'lucide-react';
import { Pilgrim } from '../types';
import * as XLSX from 'xlsx';

interface PilgrimListProps {
  pilgrims: Pilgrim[];
  onDelete: (id: string) => void;
  onEdit: (pilgrim: Pilgrim) => void;
  onViewDetails: (pilgrim: Pilgrim) => void;
}

const PilgrimList: React.FC<PilgrimListProps> = ({ pilgrims, onDelete, onEdit, onViewDetails }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPilgrims = pilgrims.filter(p => 
    p.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.nationalId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.serialNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const exportToExcel = () => {
    const dataToExport = pilgrims.map(p => ({
      'رقم الترتيب': p.serialNumber,
      'اسم الحاج كاملاً': p.fullName,
      'رقم البطاقة الوطنية': p.nationalId,
      'رقم الجواز': p.passportNumber,
      'تاريخ الازدياد': p.dateOfBirth,
      'السن': p.age,
      'العنوان': p.address,
      'الهاتف': p.phone,
      'قريب للاتصال': p.relativeName,
      'نوع القرابة': p.relativeRelation,
      'هاتف القريب': p.relativePhone,
      'ملاحظات عامة': p.notes,
      'المستوى الدراسي': p.educationLevel,
      'حالة الأداء': p.paymentStatus,
      'نوع الرفيق': p.companionType,
      'التواصل': p.communicationStatus
    }));

    const ws = XLSX.utils.json_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "قائمة الحجاج");
    XLSX.writeFile(wb, `قائمة_حجاج_المؤطر_عبدالغفور_${new Date().toLocaleDateString()}.xlsx`);
  };

  const handlePrintList = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const originalTitle = document.title;
    document.title = `قائمة_حجاج_المؤطر_عبد_الغفور_صادق_${new Date().toLocaleDateString('ar-MA')}`;
    window.print();
    document.title = originalTitle;
  };

  const isUnstable = (notes: string) => {
    const keywords = ['غير مستقرة', 'مريض', 'تعبان', 'صحة ضعيفة', 'نفسية صعبة'];
    return keywords.some(keyword => notes?.includes(keyword));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 no-print">
        <div>
          <h2 className="text-2xl font-bold text-emerald-900 dark:text-emerald-100">قائمة الحجاج</h2>
          <p className="text-gray-500 text-sm mt-1">إجمالي الحجاج المسجلين: {pilgrims.length}</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-72">
            <Search className="absolute right-3 top-2.5 text-gray-400" size={20} />
            <input 
              type="text"
              placeholder="ابحث بالاسم، ر.ت أو رقم البطاقة..."
              className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl py-2.5 pr-11 pl-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            type="button"
            onClick={handlePrintList}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-red-500 p-2.5 rounded-xl transition-all text-red-600 flex items-center gap-2 shadow-sm cursor-pointer active:scale-95"
          >
            <FileDown size={20} />
            <span className="hidden sm:inline font-medium">تصدير PDF</span>
          </button>
          <button 
            type="button"
            onClick={handlePrintList}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-blue-500 p-2.5 rounded-xl transition-all text-blue-600 flex items-center gap-2 shadow-sm cursor-pointer active:scale-95"
          >
            <Printer size={20} />
            <span className="hidden sm:inline font-medium">طباعة القائمة</span>
          </button>
          <button 
            type="button"
            onClick={exportToExcel}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-emerald-500 p-2.5 rounded-xl transition-all text-emerald-700 dark:text-emerald-400 flex items-center gap-2 shadow-sm cursor-pointer active:scale-95"
          >
            <Download size={20} />
            <span className="hidden sm:inline font-medium">تصدير إكسيل</span>
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden print:shadow-none print:border-none">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="bg-emerald-50/50 dark:bg-gray-700/50 text-emerald-900 dark:text-emerald-100 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">ر.ت</th>
                <th className="px-6 py-4">الحاج</th>
                <th className="px-6 py-4">رقم البطاقة</th>
                <th className="px-6 py-4">السن</th>
                <th className="px-6 py-4">التواصل</th>
                <th className="px-6 py-4">الأداء</th>
                <th className="px-6 py-4 no-print">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {filteredPilgrims.map((pilgrim) => {
                const unstable = isUnstable(pilgrim.notes);
                return (
                  <tr 
                    key={pilgrim.id} 
                    className={`transition-colors ${unstable ? 'bg-red-50 dark:bg-red-900/10 hover:bg-red-100 dark:hover:bg-red-900/20' : 'hover:bg-emerald-50/30 dark:hover:bg-gray-700/30'}`}
                  >
                    <td className="px-6 py-4 font-bold text-amber-600">#{pilgrim.serialNumber}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center overflow-hidden border border-emerald-200 dark:border-emerald-800">
                          {pilgrim.photo ? (
                            <img src={pilgrim.photo} className="w-full h-full object-cover" />
                          ) : (
                            <UserCircle size={28} className="text-emerald-700 dark:text-emerald-300" />
                          )}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-sm text-gray-800 dark:text-gray-100">{pilgrim.fullName}</span>
                          {unstable && <span className="text-[9px] text-red-600 font-bold">حالة خاصة</span>}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">{pilgrim.nationalId}</td>
                    <td className="px-6 py-4 text-sm font-medium">{pilgrim.age} سنة</td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">
                      <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-[11px] font-bold">
                        {pilgrim.communicationStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                        pilgrim.paymentStatus === 'نعم' 
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' 
                          : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                      }`}>
                        {pilgrim.paymentStatus === 'نعم' ? 'مؤدى' : 'غير مؤدى'}
                      </span>
                    </td>
                    <td className="px-6 py-4 no-print">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => onViewDetails(pilgrim)}
                          className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors cursor-pointer"
                          title="عرض"
                        >
                          <Eye size={18} />
                        </button>
                        <button 
                          onClick={() => onEdit(pilgrim)}
                          className="p-2 text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20 rounded-lg transition-colors cursor-pointer"
                          title="تعديل"
                        >
                          <Edit size={18} />
                        </button>
                        <button 
                          onClick={() => onDelete(pilgrim.id)}
                          className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors cursor-pointer"
                          title="حذف"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredPilgrims.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-400 italic">لا توجد نتائج مطابقة للبحث</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PilgrimList;

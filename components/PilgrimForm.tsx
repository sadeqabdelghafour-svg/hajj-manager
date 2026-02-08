
import React, { useState, useEffect } from 'react';
import { Camera, Save, X, User, Phone, MapPin, Printer, Info, Building, Hotel, Map as MapIcon, FileDown } from 'lucide-react';
import { Pilgrim } from '../types';
import { calculateAge, getGregorianDate } from '../utils';

interface PilgrimFormProps {
  initialData?: Pilgrim;
  onSubmit: (pilgrim: Pilgrim) => void;
  onCancel: () => void;
  autoSerial?: string;
}

const PilgrimForm: React.FC<PilgrimFormProps> = ({ initialData, onSubmit, onCancel, autoSerial }) => {
  const [formData, setFormData] = useState<Partial<Pilgrim>>(initialData || {
    serialNumber: autoSerial || '',
    fullName: '',
    nationalId: '',
    passportNumber: '',
    dateOfBirth: '',
    age: 0,
    address: '',
    district: 'الأولى',
    phone: '',
    relativeName: '',
    relativeRelation: '',
    relativePhone: '',
    notes: '',
    educationLevel: 'ابتدائي',
    paymentStatus: 'لا',
    companionType: 'منفرد',
    communicationStatus: 'تواصل مباشر',
    photo: '',
    medinaHotel: '',
    medinaFloor: '',
    medinaRoom: '',
    meccaHotel: '',
    meccaFloor: '',
    meccaRoom: '',
  });

  const [preview, setPreview] = useState<string>(initialData?.photo || '');

  useEffect(() => {
    if (formData.dateOfBirth) {
      const age = calculateAge(formData.dateOfBirth);
      setFormData(prev => ({ ...prev, age }));
    }
  }, [formData.dateOfBirth]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPreview(base64);
        setFormData(prev => ({ ...prev, photo: base64 }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePrint = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const originalTitle = document.title;
    document.title = `استمارة_الحاج_${formData.fullName || 'جديد'}`;
    window.print();
    document.title = originalTitle;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pilgrim: Pilgrim = {
      ...formData as Pilgrim,
      id: initialData?.id || Date.now().toString(),
      createdAt: initialData?.createdAt || Date.now(),
    };
    onSubmit(pilgrim);
  };

  const inputClass = "w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl py-2.5 px-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none text-sm";
  const labelClass = "block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1 mr-1 uppercase tracking-wider";

  return (
    <div className="animate-slide-up pb-10 print:pb-0 print:m-0">
      <div className="flex justify-between items-center mb-6 no-print">
        <div>
          <h2 className="text-2xl font-bold">{initialData ? 'تعديل بيانات حاج' : 'إضافة حاج جديد'}</h2>
          <p className="text-gray-500 text-sm mt-1">المرجو ملء جميع الخانات بعناية</p>
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={onCancel} className="p-2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">
            <X size={24} />
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden print:shadow-none print:border-none print:rounded-none print:w-full print:max-w-none">
        {/* رأس الاستمارة */}
        <div className="p-8 border-b-2 border-emerald-800 flex flex-row justify-between items-start bg-white dark:bg-gray-800 print:p-8 print:border-b-4">
          <div className="text-right">
            <p className="text-[10px] font-bold text-gray-400 mb-1">تاريخ ملء الاستمارة</p>
            <p className="text-sm font-bold text-emerald-800 dark:text-emerald-400 mb-4">{getGregorianDate()}</p>
            
            <div className="no-print">
               <label className={labelClass}>رقم الترتيب (ر.ت)</label>
               <input 
                  type="text" required value={formData.serialNumber} 
                  onChange={e => setFormData({...formData, serialNumber: e.target.value})}
                  className={inputClass + " w-24 font-bold text-emerald-700 text-center"} placeholder="000"
                />
            </div>
            <div className="hidden print:block border-2 border-emerald-800 p-2 rounded-lg text-center min-w-[100px]">
              <p className="text-xs font-bold text-gray-400">رقم الترتيب</p>
              <p className="text-xl font-black text-emerald-800">{formData.serialNumber}</p>
            </div>
          </div>

          <div className="text-center flex-1 mx-4">
            <h1 className="text-2xl font-black text-emerald-900 dark:text-white mb-1">استمارة معلومات الحاج</h1>
            <div className="w-32 h-1 bg-emerald-800 mx-auto mb-3"></div>
            <p className="text-sm font-bold text-gray-600 dark:text-gray-300">المؤطر المرافق: عبد الغفور صادق</p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="relative group">
              <div className="w-28 h-32 bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden border-2 border-gray-300 dark:border-gray-600 flex items-center justify-center transition-all group-hover:border-emerald-500">
                {preview ? (
                  <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <User size={32} className="text-gray-200" />
                )}
                <label className="absolute inset-0 cursor-pointer opacity-0 group-hover:opacity-100 bg-black/40 flex items-center justify-center transition-opacity rounded-lg no-print">
                  <Camera className="text-white" size={20} />
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                </label>
              </div>
            </div>
            <p className="text-[9px] font-bold text-gray-400 uppercase">صورة الحاج</p>
          </div>
        </div>

        {/* جسم الاستمارة */}
        <div className="p-8 space-y-8 print:p-8 print:space-y-6 text-right">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 print:gap-4">
            <div className="lg:col-span-2">
              <label className={labelClass}>2. اسم الحاج كاملاً</label>
              <input 
                type="text" required value={formData.fullName} 
                onChange={e => setFormData({...formData, fullName: e.target.value})}
                className={inputClass} placeholder="الاسم الشخصي والعائلي"
              />
            </div>
            <div>
              <label className={labelClass}>3. رقم البطاقة الوطنية</label>
              <input 
                type="text" required value={formData.nationalId} 
                onChange={e => setFormData({...formData, nationalId: e.target.value})}
                className={inputClass} placeholder="رقم البطاقة"
              />
            </div>
            <div>
              <label className={labelClass}>4. رقم الجواز</label>
              <input 
                type="text" required value={formData.passportNumber} 
                onChange={e => setFormData({...formData, passportNumber: e.target.value})}
                className={inputClass} placeholder="رقم جواز السفر"
              />
            </div>
            <div>
              <label className={labelClass}>5. تاريخ الازدياد</label>
              <input 
                type="date" required value={formData.dateOfBirth} 
                onChange={e => setFormData({...formData, dateOfBirth: e.target.value})}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>6. السن (يحسب تلقائياً)</label>
              <input type="number" readOnly value={formData.age} className={inputClass + " bg-gray-100 dark:bg-gray-800 font-bold text-emerald-700"} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 print:gap-4">
            <div className="md:col-span-1 lg:col-span-1">
              <label className={labelClass}>7. العنوان</label>
              <div className="relative">
                <MapPin className="absolute right-3 top-2.5 text-gray-400 no-print" size={18} />
                <input 
                  type="text" value={formData.address} 
                  onChange={e => setFormData({...formData, address: e.target.value})}
                  className={inputClass + " print:pr-4 pr-10"} placeholder="العنوان السكني"
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>اسم المقاطعة</label>
              <div className="relative">
                <Building className="absolute right-3 top-2.5 text-gray-400 no-print" size={18} />
                <select 
                  value={formData.district} 
                  onChange={e => setFormData({...formData, district: e.target.value})}
                  className={inputClass + " print:pr-4 pr-10"}
                >
                  <option value="الأولى">الأولى</option>
                  <option value="الثانية">الثانية</option>
                  <option value="الثالثة">الثالثة</option>
                  <option value="الرابعة">الرابعة</option>
                </select>
              </div>
            </div>
            <div>
              <label className={labelClass}>8. الهاتف</label>
              <div className="relative">
                <Phone className="absolute right-3 top-2.5 text-gray-400 no-print" size={18} />
                <input 
                  type="tel" required value={formData.phone} 
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className={inputClass + " print:pr-4 pr-10"} placeholder="رقم الهاتف"
                />
              </div>
            </div>
          </div>

          <div className="p-6 bg-gray-50 dark:bg-gray-900/10 rounded-2xl border-2 border-gray-100 dark:border-gray-800 print:p-6 print:bg-white print:border-gray-200">
            <h3 className="text-xs font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2 mb-4 uppercase">
              <Info size={16} className="no-print" /> بيانات التواصل عند الطوارئ
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>9. اسم القريب</label>
                <input type="text" value={formData.relativeName} onChange={e => setFormData({...formData, relativeName: e.target.value})} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>10. نوع القرابة</label>
                <input type="text" value={formData.relativeRelation} onChange={e => setFormData({...formData, relativeRelation: e.target.value})} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>11. هاتفه</label>
                <input type="tel" value={formData.relativePhone} onChange={e => setFormData({...formData, relativePhone: e.target.value})} className={inputClass} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 print:gap-4">
            <div>
              <label className={labelClass}>13. المستوى الدراسي</label>
              <select value={formData.educationLevel} onChange={e => setFormData({...formData, educationLevel: e.target.value})} className={inputClass}>
                <option value="أمي">أمي</option>
                <option value="ابتدائي">ابتدائي</option>
                <option value="إعدادي">إعدادي</option>
                <option value="ثانوي">ثانوي</option>
                <option value="جامعي">جامعي</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>14. الأداء (تم السداد)</label>
              <select value={formData.paymentStatus} onChange={e => setFormData({...formData, paymentStatus: e.target.value})} className={inputClass}>
                <option value="نعم">نعم</option>
                <option value="لا">لا</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>15. نوع الرفيق</label>
              <select value={formData.companionType} onChange={e => setFormData({...formData, companionType: e.target.value})} className={inputClass}>
                <option value="منفرد">منفرد</option>
                <option value="زوج">زوج</option>
                <option value="محرم">محرم</option>
                <option value="رفقة آمنة">رفقة آمنة</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>التواصل</label>
              <select value={formData.communicationStatus} onChange={e => setFormData({...formData, communicationStatus: e.target.value})} className={inputClass}>
                <option value="تواصل مباشر">تواصل مباشر</option>
                <option value="عبر الهاتف">عبر الهاتف</option>
              </select>
            </div>
          </div>

          {/* قسم الإسكان */}
          <div className="space-y-6">
            <h3 className="text-xs font-black text-amber-800 dark:text-amber-400 flex items-center gap-2 uppercase">
              <Hotel size={16} className="no-print" /> الإسكان في الديار المقدسة
            </h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-6 bg-emerald-50/50 dark:bg-emerald-900/10 rounded-2xl border-2 border-emerald-100 dark:border-emerald-800">
                <h4 className="text-sm font-bold text-emerald-800 dark:text-emerald-300 mb-4 flex items-center gap-2">
                  <MapIcon size={16} /> المدينة المنورة
                </h4>
                <div className="space-y-4">
                  <div>
                    <label className={labelClass}>الفندق</label>
                    <input type="text" value={formData.medinaHotel} onChange={e => setFormData({...formData, medinaHotel: e.target.value})} className={inputClass} placeholder="اسم الفندق بالمدينة" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>الطابق</label>
                      <input type="text" value={formData.medinaFloor} onChange={e => setFormData({...formData, medinaFloor: e.target.value})} className={inputClass} placeholder="الطابق" />
                    </div>
                    <div>
                      <label className={labelClass}>رقم الغرفة</label>
                      <input type="text" value={formData.medinaRoom} onChange={e => setFormData({...formData, medinaRoom: e.target.value})} className={inputClass} placeholder="رقم الغرفة" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-amber-50/50 dark:bg-amber-900/10 rounded-2xl border-2 border-amber-100 dark:border-amber-800">
                <h4 className="text-sm font-bold text-amber-800 dark:text-amber-300 mb-4 flex items-center gap-2">
                  <MapIcon size={16} /> مكة المكرمة
                </h4>
                <div className="space-y-4">
                  <div>
                    <label className={labelClass}>الفندق</label>
                    <input type="text" value={formData.meccaHotel} onChange={e => setFormData({...formData, meccaHotel: e.target.value})} className={inputClass} placeholder="اسم الفندق بمكة" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>الطابق</label>
                      <input type="text" value={formData.meccaFloor} onChange={e => setFormData({...formData, meccaFloor: e.target.value})} className={inputClass} placeholder="الطابق" />
                    </div>
                    <div>
                      <label className={labelClass}>رقم الغرفة</label>
                      <input type="text" value={formData.meccaRoom} onChange={e => setFormData({...formData, meccaRoom: e.target.value})} className={inputClass} placeholder="رقم الغرفة" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className={labelClass}>12. ملاحظات عامة (الحالة الصحية، الاستعداد النفسي...)</label>
            <textarea 
              rows={4} 
              value={formData.notes} 
              onChange={e => setFormData({...formData, notes: e.target.value})}
              className={inputClass + " resize-none print:min-h-[120px]"} 
              placeholder="اكتب الملاحظات هنا..."
            />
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

        <div className="p-6 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-100 dark:border-gray-700 flex flex-wrap justify-end gap-3 no-print">
          <button 
            type="button" 
            onClick={onCancel}
            className="px-5 py-2.5 text-gray-600 dark:text-gray-300 font-bold hover:bg-gray-100 dark:hover:bg-gray-600 rounded-xl transition-colors cursor-pointer"
          >
            إلغاء
          </button>
          <button 
            type="button" 
            onClick={handlePrint}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg transition-all cursor-pointer active:scale-95"
          >
            <FileDown size={20} />
            تصدير PDF
          </button>
          <button 
            type="button" 
            onClick={handlePrint}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg transition-all cursor-pointer active:scale-95"
          >
            <Printer size={20} />
            طباعة
          </button>
          <button 
            type="submit"
            className="bg-emerald-800 hover:bg-emerald-900 text-white px-8 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg transition-all cursor-pointer active:scale-95"
          >
            <Save size={20} />
            حفظ البيانات
          </button>
        </div>
      </form>
    </div>
  );
};

export default PilgrimForm;

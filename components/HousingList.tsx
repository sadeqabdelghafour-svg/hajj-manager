
import React, { useState } from 'react';
import { Hotel, Search, Printer, User, Home, ArrowLeftRight, Building, Map as MapIcon } from 'lucide-react';
import { Pilgrim } from '../types';

interface HousingListProps {
  pilgrims: Pilgrim[];
}

const HousingList: React.FC<HousingListProps> = ({ pilgrims }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationTab, setLocationTab] = useState<'medina' | 'mecca'>('medina');

  // تصفية الحجاج وتجميعهم حسب الموقع المختار
  const getGroupedHousing = (location: 'medina' | 'mecca') => {
    const keyHotel = location === 'medina' ? 'medinaHotel' : 'meccaHotel';
    const keyRoom = location === 'medina' ? 'medinaRoom' : 'meccaRoom';
    const keyFloor = location === 'medina' ? 'medinaFloor' : 'meccaFloor';

    const pilgrimsWithHousing = pilgrims.filter(p => p[keyHotel] || p[keyRoom]);
    const filtered = pilgrimsWithHousing.filter(p => 
      p.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p[keyHotel]?.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const grouped: { [key: string]: { [key: string]: Pilgrim[] } } = {};

    filtered.forEach(p => {
      const hotel = p[keyHotel] || 'غير محدد';
      const room = p[keyRoom] || 'بدون رقم';
      
      if (!grouped[hotel]) grouped[hotel] = {};
      if (!grouped[hotel][room]) grouped[hotel][room] = [];
      
      grouped[hotel][room].push(p);
    });

    return grouped;
  };

  const groupedHousing = getGroupedHousing(locationTab);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 no-print">
        <div>
          <h2 className="text-2xl font-bold text-emerald-900 dark:text-emerald-100">الإسكان</h2>
          <p className="text-gray-500 text-sm mt-1">تنظيم الحجاج حسب الفنادق والغرف في الديار المقدسة</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute right-3 top-2.5 text-gray-400" size={18} />
            <input 
              type="text"
              placeholder="ابحث عن فندق أو حاج..."
              className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl py-2 px-10 focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={handlePrint}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-bold shadow-md transition-all"
          >
            <Printer size={18} />
            طباعة القائمة
          </button>
        </div>
      </div>

      {/* تبويبات الموقع */}
      <div className="flex p-1 bg-gray-200 dark:bg-gray-700 rounded-2xl w-full md:w-72 no-print">
        <button 
          onClick={() => setLocationTab('medina')}
          className={`flex-1 py-2 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${locationTab === 'medina' ? 'bg-white dark:bg-gray-800 text-emerald-700 shadow-sm' : 'text-gray-500'}`}
        >
          <MapIcon size={16} /> المدينة المنورة
        </button>
        <button 
          onClick={() => setLocationTab('mecca')}
          className={`flex-1 py-2 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${locationTab === 'mecca' ? 'bg-white dark:bg-gray-800 text-amber-700 shadow-sm' : 'text-gray-500'}`}
        >
          <MapIcon size={16} /> مكة المكرمة
        </button>
      </div>

      <div className="space-y-8">
        {Object.keys(groupedHousing).length === 0 ? (
          <div className="bg-white dark:bg-gray-800 p-12 rounded-3xl text-center border border-gray-100 dark:border-gray-700">
            <Hotel className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">لا توجد بيانات سكن مسجلة في {locationTab === 'medina' ? 'المدينة' : 'مكة'} حالياً.</p>
          </div>
        ) : (
          Object.entries(groupedHousing).map(([hotel, rooms]) => (
            <div key={hotel} className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
              <div className={`${locationTab === 'medina' ? 'bg-emerald-800' : 'bg-amber-800'} p-4 text-white flex items-center gap-3`}>
                <Hotel size={24} className={locationTab === 'medina' ? 'text-emerald-200' : 'text-amber-200'} />
                <h3 className="text-lg font-bold">فندق: {hotel} ({locationTab === 'medina' ? 'المدينة المنورة' : 'مكة المكرمة'})</h3>
              </div>
              
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(rooms).map(([room, hujjaj]) => (
                  <div key={room} className="border border-gray-100 dark:border-gray-700 rounded-2xl p-4 bg-gray-50 dark:bg-gray-900/40 hover:shadow-md transition-all">
                    <div className="flex items-center justify-between mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">
                      <div className="flex items-center gap-2">
                        <Home size={18} className={locationTab === 'medina' ? 'text-emerald-600' : 'text-amber-600'} />
                        <span className={`font-black ${locationTab === 'medina' ? 'text-emerald-800 dark:text-emerald-400' : 'text-amber-800 dark:text-amber-400'}`}>غرفة رقم: {room}</span>
                      </div>
                      <span className="bg-white dark:bg-gray-800 px-2 py-0.5 rounded-lg text-[10px] font-bold border border-gray-200 dark:border-gray-700">
                        {hujjaj.length} حجاج
                      </span>
                    </div>
                    
                    <ul className="space-y-2">
                      {hujjaj.map(h => (
                        <li key={h.id} className="flex flex-col gap-1 bg-white dark:bg-gray-800 p-2 rounded-lg border border-gray-50 dark:border-gray-800">
                          <div className="flex items-center gap-2">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${locationTab === 'medina' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                              {h.serialNumber}
                            </div>
                            <span className="font-bold flex-1 truncate text-sm">{h.fullName}</span>
                          </div>
                          {(locationTab === 'medina' ? h.medinaFloor : h.meccaFloor) && (
                             <div className="flex items-center gap-1 text-[9px] text-gray-500 mr-8">
                               <Building size={10} />
                               <span>الطابق: {locationTab === 'medina' ? h.medinaFloor : h.meccaFloor}</span>
                             </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* نموذج للطباعة فقط */}
      <div className="hidden print:block fixed inset-0 bg-white z-[9999] p-10 overflow-y-auto">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-black text-emerald-900">توزيع الإسكان والمبيت - {locationTab === 'medina' ? 'المدينة المنورة' : 'مكة المكرمة'}</h1>
            <p className="text-lg font-bold text-gray-600 mt-2">المؤطر المرافق: عبد الغفور صادق</p>
            <div className="w-48 h-1 bg-emerald-800 mx-auto mt-4"></div>
        </div>

        {Object.entries(groupedHousing).map(([hotel, rooms]) => (
          <div key={hotel} className="mb-10 break-inside-avoid">
            <h2 className={`text-xl font-black bg-gray-100 p-3 border-r-8 ${locationTab === 'medina' ? 'border-emerald-800' : 'border-amber-800'} mb-6`}>فندق: {hotel}</h2>
            <div className="grid grid-cols-2 gap-8">
              {Object.entries(rooms).map(([room, hujjaj]) => (
                <div key={room} className="border-2 border-gray-300 p-4 rounded-xl">
                  <div className={`flex justify-between items-center border-b-2 ${locationTab === 'medina' ? 'border-emerald-600' : 'border-amber-600'} pb-2 mb-4`}>
                    <h4 className="font-black text-lg">الغرفة: {room}</h4>
                    {(locationTab === 'medina' ? hujjaj[0].medinaFloor : hujjaj[0].meccaFloor) && <span className="text-sm font-bold">الطابق: {locationTab === 'medina' ? hujjaj[0].medinaFloor : hujjaj[0].meccaFloor}</span>}
                  </div>
                  <table className="w-full text-right">
                    <thead>
                      <tr className="text-xs font-bold text-gray-500 border-b">
                        <th className="py-1">ر.ت</th>
                        <th className="py-1">اسم الحاج</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hujjaj.map(h => (
                        <tr key={h.id} className="border-b last:border-0">
                          <td className={`py-2 font-bold w-12 ${locationTab === 'medina' ? 'text-emerald-800' : 'text-amber-800'}`}>{h.serialNumber}</td>
                          <td className="py-2 font-black">{h.fullName}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HousingList;

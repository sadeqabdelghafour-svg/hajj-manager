
import React from 'react';
import { Users, UserPlus, TrendingUp, CheckCircle } from 'lucide-react';
import { Pilgrim } from '../types';

interface DashboardProps {
  pilgrims: Pilgrim[];
  onAdd: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ pilgrims, onAdd }) => {
  const stats = [
    { label: 'إجمالي الحجاج', value: pilgrims.length, icon: <Users className="text-emerald-600" />, bg: 'bg-emerald-100' },
    { label: 'تم سداد الأداء', value: pilgrims.filter(p => p.paymentStatus === 'نعم').length, icon: <CheckCircle className="text-blue-600" />, bg: 'bg-blue-100' },
    { label: 'كبار السن (+65)', value: pilgrims.filter(p => p.age >= 65).length, icon: <TrendingUp className="text-amber-600" />, bg: 'bg-amber-100' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* تم إزالة قسم الترحيب واستبداله فقط بزر الإضافة للتنظيم */}
      <div className="flex justify-end items-center no-print">
        <button 
          onClick={onAdd}
          className="bg-emerald-800 hover:bg-emerald-900 text-white px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg transition-all transform hover:-translate-y-1"
        >
          <UserPlus size={20} />
          <span>إضافة حاج جديد</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-5 transition-transform hover:scale-[1.02]">
            <div className={`w-14 h-14 ${stat.bg} dark:bg-opacity-20 rounded-2xl flex items-center justify-center`}>
              {React.cloneElement(stat.icon as React.ReactElement, { size: 28 })}
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{stat.label}</p>
              <p className="text-2xl font-extrabold mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <div className="w-2 h-6 bg-amber-500 rounded-full"></div>
            آخر الحجاج المسجلين
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pilgrims.slice(-6).reverse().map((pilgrim) => (
              <div key={pilgrim.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-800 flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {pilgrim.photo ? <img src={pilgrim.photo} className="w-full h-full rounded-full object-cover" /> : pilgrim.fullName[0]}
                  </div>
                  <div>
                    <p className="font-bold text-sm truncate max-w-[150px]">{pilgrim.fullName}</p>
                    <p className="text-[11px] text-gray-500">{pilgrim.nationalId}</p>
                  </div>
                </div>
                <div className="text-xs text-gray-400 shrink-0">{new Date(pilgrim.createdAt).toLocaleDateString('ar-MA')}</div>
              </div>
            ))}
            {pilgrims.length === 0 && (
              <p className="text-center col-span-2 py-8 text-gray-400 text-sm">لا يوجد حجاج مسجلون حالياً</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;


import React, { useState } from 'react';
import { Save, User, Lock, ShieldCheck, Globe } from 'lucide-react';
import { AppSettings } from '../types';

interface SettingsProps {
  settings: AppSettings;
  onUpdate: (settings: AppSettings) => void;
}

const Settings: React.FC<SettingsProps> = ({ settings, onUpdate }) => {
  const [oldPassword, setOldPassword] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    language: settings.language,
    darkMode: settings.darkMode,
    hijriOffset: settings.hijriOffset || 0
  });

  const isRTL = settings.language === 'ar';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const isChangingAccount = formData.username.trim() !== '' || formData.password.trim() !== '';
    
    if (isChangingAccount) {
      const actualOldPass = settings.password || '123';
      if (oldPassword !== actualOldPass) {
        alert(isRTL ? 'يجب إدخال كلمة المرور القديمة بشكل صحيح لتغيير بيانات الحساب!' : 'Incorrect current password for account changes!');
        return;
      }
    }

    onUpdate({
      ...settings,
      username: formData.username.trim() !== '' ? formData.username : settings.username,
      password: formData.password.trim() !== '' ? formData.password : settings.password,
      language: formData.language,
      darkMode: formData.darkMode,
      hijriOffset: formData.hijriOffset
    });
    
    alert(isRTL ? 'تم حفظ الإعدادات وتحديث الواجهة' : 'Settings updated successfully');
    setOldPassword('');
    setFormData(prev => ({ ...prev, username: '', password: '' }));
  };

  const inputClass = "w-full bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl py-3 px-4 focus:ring-2 focus:ring-emerald-600 transition-all outline-none text-sm font-bold text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500";
  const labelClass = "block text-sm font-black text-emerald-900 dark:text-emerald-300 mb-2 mr-1 uppercase";

  return (
    <div className="max-w-4xl mx-auto animate-fade-in pb-10">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-emerald-900 dark:text-emerald-50">{isRTL ? 'إعدادات النظام' : 'System Settings'}</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{isRTL ? 'تخصيص الحساب، اللغة، والمظهر' : 'Customize account, language, and appearance'}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* الحساب والأمان */}
          <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
            <h3 className="text-lg font-black mb-6 flex items-center gap-2 text-emerald-900 dark:text-emerald-100">
              <ShieldCheck size={20} /> {isRTL ? 'الأمان والحساب' : 'Account & Security'}
            </h3>
            <div className="space-y-4">
              <div>
                <label className={labelClass}>{isRTL ? 'اسم مستخدم جديد' : 'New Username'}</label>
                <div className="relative">
                  <User className="absolute right-3 top-3.5 text-gray-400 dark:text-gray-500" size={16} />
                  <input 
                    type="text" 
                    value={formData.username} 
                    onChange={e => setFormData({...formData, username: e.target.value})} 
                    className={inputClass + " pr-10"} 
                    placeholder={isRTL ? "اتركه فارغاً لعدم التغيير" : "Leave blank to keep same"} 
                  />
                </div>
              </div>
              <div>
                <label className={labelClass}>{isRTL ? 'كلمة مرور جديدة' : 'New Password'}</label>
                <div className="relative">
                  <Lock className="absolute right-3 top-3.5 text-gray-400 dark:text-gray-500" size={16} />
                  <input 
                    type="password" 
                    value={formData.password} 
                    onChange={e => setFormData({...formData, password: e.target.value})} 
                    className={inputClass + " pr-10"} 
                    placeholder={isRTL ? "اتركها فارغة لعدم التغيير" : "Leave blank to keep same"} 
                  />
                </div>
              </div>
              
              {(formData.username || formData.password) && (
                <div className="pt-4 mt-4 border-t border-gray-100 dark:border-gray-700 animate-slide-up">
                  <label className={labelClass + " text-amber-600 dark:text-amber-400"}>{isRTL ? 'أدخل كلمة المرور القديمة للتأكيد' : 'Enter Old Password to Confirm'}</label>
                  <input 
                    type="password" 
                    required
                    value={oldPassword} 
                    onChange={e => setOldPassword(e.target.value)} 
                    className={inputClass + " border-amber-500/50 focus:ring-amber-500"} 
                  />
                </div>
              )}
            </div>
          </div>

          {/* التفضيلات */}
          <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
            <h3 className="text-lg font-black mb-6 flex items-center gap-2 text-emerald-900 dark:text-emerald-100">
              <Globe size={20} /> {isRTL ? 'التفضيلات العامة' : 'General Preferences'}
            </h3>
            <div className="space-y-4">
              <div>
                <label className={labelClass}>{isRTL ? 'لغة التطبيق' : 'Application Language'}</label>
                <select 
                  value={formData.language} 
                  onChange={e => setFormData({...formData, language: e.target.value as any})}
                  className={inputClass}
                >
                  <option value="ar">العربية (اللغة الأم)</option>
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>{isRTL ? 'تصحيح التاريخ الهجري (بالأيام)' : 'Hijri Correction (Days)'}</label>
                <input 
                  type="number" 
                  value={formData.hijriOffset} 
                  onChange={e => setFormData({...formData, hijriOffset: parseInt(e.target.value) || 0})} 
                  className={inputClass} 
                />
              </div>
              <div className="pt-4">
                 <button 
                  type="button"
                  onClick={() => setFormData({...formData, darkMode: !formData.darkMode})}
                  className={`w-full py-3 px-4 rounded-xl font-bold flex items-center justify-between transition-all ${formData.darkMode ? 'bg-gray-700 text-amber-400' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                 >
                   <span className="dark:text-white">{isRTL ? 'الوضع الليلي' : 'Dark Mode'}</span>
                   <div className={`w-12 h-6 rounded-full relative transition-colors ${formData.darkMode ? 'bg-amber-500' : 'bg-gray-300'}`}>
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formData.darkMode ? 'left-1' : 'left-7'}`}></div>
                   </div>
                 </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button 
            type="submit" 
            className="bg-emerald-800 hover:bg-emerald-900 text-white px-10 py-5 rounded-2xl font-black flex items-center gap-3 shadow-xl transform transition active:scale-95 text-lg"
          >
            <Save size={24} /> 
            {isRTL ? 'حفظ كافة الإعدادات' : 'Save All Settings'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Settings;

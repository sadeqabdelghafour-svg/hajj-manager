
export const getCountdown = (targetDate: Date) => {
  const now = new Date();
  let target = new Date(targetDate.getTime());
  if (target.getTime() <= now.getTime()) {
    target = new Date(2026, 4, 26, 0, 0, 0); 
  }

  const diffInMs = target.getTime() - now.getTime();
  const totalDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  const months = Math.floor(totalDays / 30);
  const days = totalDays % 30;

  return { months, days };
};

/**
 * دالة الحصول على التاريخ الهجري مع دعم المعايرة اليدوية
 * @param offset عدد الأيام للإضافة أو النقصان
 */
export const getHijriDate = (offset: number = 0) => {
  const date = new Date();
  // تطبيق التصحيح اليدوي على التاريخ
  date.setDate(date.getDate() + offset);
  
  try {
    const formatter = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-uma-nu-latn', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    const formatted = formatter.format(date);
    
    const yearMatch = formatted.match(/\d{4}/);
    if (yearMatch && parseInt(yearMatch[0]) > 2000) {
      throw new Error('Fallback');
    }
    
    return formatted;
  } catch (e) {
    // خوارزمية يدوية احتياطية (Standard Kuwaity Calendar)
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    
    let m = month;
    let y = year;
    if (m < 3) { y -= 1; m += 12; }

    let a = Math.floor(y / 100);
    let b = 2 - a + Math.floor(a / 4);
    let jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524;
    
    let l = jd - 1948440 + 10632;
    let n = Math.floor((l - 1) / 10631);
    l = l - 10631 * n + 354;
    let j = (Math.floor((10985 - l) / 5316)) * (Math.floor((50 * l) / 17719)) + (Math.floor(l / 5670)) * (Math.floor((43 * l) / 15238));
    l = l - (Math.floor((30 - j) / 15)) * (Math.floor((17719 * j) / 50)) - (Math.floor(j / 16)) * (Math.floor((15238 * j) / 43)) + 29;
    
    let hMonthIdx = Math.floor((24 * l) / 709);
    let hDay = l - Math.floor((709 * hMonthIdx) / 24);
    let hYear = 30 * n + j - 30;
    
    const islamicMonths = [
      "محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة",
      "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"
    ];

    return `${hDay} ${islamicMonths[hMonthIdx - 1]} ${hYear} هـ`;
  }
};

export const getGregorianDate = () => {
  return new Intl.DateTimeFormat('ar-MA-u-nu-latn', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date());
};

export const calculateAge = (dob: string) => {
  if (!dob) return 0;
  const birthday = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birthday.getFullYear();
  const m = today.getMonth() - birthday.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthday.getDate())) {
    age--;
  }
  return age >= 0 ? age : 0;
};

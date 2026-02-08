
export interface Pilgrim {
  id: string;
  serialNumber: string;
  fullName: string;
  nationalId: string;
  passportNumber: string;
  dateOfBirth: string;
  age: number;
  address: string;
  district: string;
  phone: string;
  relativeName: string;
  relativeRelation: string;
  relativePhone: string;
  notes: string;
  educationLevel: string;
  paymentStatus: string;
  companionType: string;
  communicationStatus: string;
  photo?: string;
  // بيانات السكن بالمدينة المنورة
  medinaHotel?: string;
  medinaFloor?: string;
  medinaRoom?: string;
  // بيانات السكن بمكة المكرمة
  meccaHotel?: string;
  meccaFloor?: string;
  meccaRoom?: string;
  createdAt: number;
}

export type View = 'dashboard' | 'list' | 'add' | 'edit' | 'settings' | 'details' | 'housing' | 'about';

export interface AppSettings {
  username: string;
  password?: string;
  language: 'ar' | 'fr' | 'en';
  darkMode: boolean;
  hijriOffset: number;
}

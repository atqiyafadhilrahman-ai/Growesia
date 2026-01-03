
export enum UserRole {
  MSME = 'msme',
  STUDENT = 'student',
  ADMIN = 'admin'
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  fullName: string;
  avatarUrl?: string;
}

export interface WebsiteContent {
  title: string;
  heroHeadline: string;
  heroSubheadline: string;
  aboutText: string;
  services: string[];
  contactInfo: {
    whatsapp: string;
    address: string;
  };
  themeColor: string;
}

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  customer: string;
  product: string;
  status: 'Berhasil' | 'Tertunda' | 'Gagal';
}

export interface ClientData {
  id: string;
  name: string;
  businessName: string;
  revenue: number;
  growth: number;
}

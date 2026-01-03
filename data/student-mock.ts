
export interface StudentProfile {
  id: string;
  name: string;
  university: string;
  level: number;
  xp: number;
  nextLevelXp: number;
  stats: {
    mentoringHours: number;
    assignedMSMEs: number;
    revenueImpact: number; // percentage
  };
  badges: Array<{ id: string; name: string; icon: string; color: string }>;
}

export interface ClientAssignment {
  id: string;
  businessName: string;
  ownerName: string;
  sector: 'Kuliner' | 'Fashion' | 'Jasa' | 'Kerajinan';
  healthScore: 'Good' | 'Warning' | 'Critical';
  lastActivity: string;
  progress: number; // 0-100
}

export const STUDENT_MOCK: StudentProfile = {
  id: 'std-1',
  name: 'Budi Santoso',
  university: 'Universitas Padjadjaran (UNPAD)',
  level: 5,
  xp: 1250,
  nextLevelXp: 2000,
  stats: {
    mentoringHours: 45,
    assignedMSMEs: 3,
    revenueImpact: 15.4
  },
  badges: [
    { id: 'b1', name: 'First Sale Hero', icon: 'Rocket', color: 'text-blue-500' },
    { id: 'b2', name: 'Tech Enabler', icon: 'Zap', color: 'text-yellow-500' },
    { id: 'b3', name: 'Growth Master', icon: 'TrendingUp', color: 'text-green-500' }
  ]
};

export const ASSIGNED_CLIENTS: ClientAssignment[] = [
  {
    id: 'c1',
    businessName: 'Warung Nasi Bu Imas',
    ownerName: 'Ibu Imas',
    sector: 'Kuliner',
    healthScore: 'Good',
    lastActivity: '3 hari yang lalu',
    progress: 75
  },
  {
    id: 'c2',
    businessName: 'Distro Bandung Juara',
    ownerName: 'Kang Dadang',
    sector: 'Fashion',
    healthScore: 'Warning',
    lastActivity: '7 hari yang lalu',
    progress: 40
  },
  {
    id: 'c3',
    businessName: 'Kriya Bambu Lembang',
    ownerName: 'Pak Asep',
    sector: 'Kerajinan',
    healthScore: 'Critical',
    lastActivity: '14 hari yang lalu',
    progress: 15
  }
];

// Project list used for the ProjectSelect dropdown
// This will eventually be fetched from Google Sheets

export const PROJECT_LIST = [
  {
    id: 'proj-001',
    name: 'আল-আমিন হাউজিং প্রকল্প',
    nameEn: 'Al-Amin Housing Project',
    location: 'ঢাকা',
    profitRatio: '15%',
    tenureMonths: 12,
  },
  {
    id: 'proj-002',
    name: 'নূর আবাসিক প্রকল্প',
    nameEn: 'Noor Residential Project',
    location: 'চট্টগ্রাম',
    profitRatio: '18%',
    tenureMonths: 24,
  },
  {
    id: 'proj-003',
    name: 'সবুজ বাংলা আবাসন',
    nameEn: 'Sabuj Bangla Housing',
    location: 'সিলেট',
    profitRatio: '20%',
    tenureMonths: 36,
  },
];

export const PROJECT_STATUS = {
  ACTIVE: 'active',
  COMPLETED: 'completed',
  UPCOMING: 'upcoming',
};

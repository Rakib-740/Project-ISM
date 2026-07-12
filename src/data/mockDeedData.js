// Mock deed data for development and preview purposes.
// Mirrors the DeedData shape defined in src/constants/deedSchema.js

const mockDeedData = {
  investor: {
    id: 'inv-001',
    name: 'মোঃ আবদুল করিম',
    nameEn: 'Md. Abdul Karim',
    fatherName: 'মোঃ রহিম উদ্দিন',
    motherName: 'মোছাঃ রহিমা বেগম',
    nid: '1234567890123',
    address: 'গ্রাম: উত্তর পাড়া, পোঃ বাজার, উপজেলা: দোহার, জেলা: ঢাকা',
    phone: '০১৭১২-৩৪৫৬৭৮',
  },
  project: {
    id: 'proj-001',
    name: 'আল-আমিন হাউজিং প্রকল্প',
    profitRatio: '১৫%',
    tenureMonths: 12,
  },
  investment: {
    amount: 500000,
    amountInWords: 'পাঁচ লক্ষ টাকা মাত্র',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    deedNumber: 'ISM-2024-001',
    deedDate: '2024-01-01',
  },
};

export default mockDeedData;

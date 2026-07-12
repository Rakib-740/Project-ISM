import { fetchSheetData } from './googleSheets';
import { GOOGLE_SHEETS_CONFIG } from '../constants/config';

// Fallback mock investors for development
const MOCK_INVESTORS = [
  {
    id: 'inv-001',
    name: 'মোঃ আবদুল করিম',
    fatherName: 'মোঃ রহিম উদ্দিন',
    motherName: 'মোছাঃ রহিমা বেগম',
    nid: '1234567890123',
    address: 'গ্রাম: উত্তর পাড়া, পোঃ বাজার, উপজেলা: দোহার, জেলা: ঢাকা',
    phone: '০১৭১২-৩৪৫৬৭৮',
  },
  {
    id: 'inv-002',
    name: 'মোছাঃ ফাতেমা বেগম',
    fatherName: 'মোঃ আলী হোসেন',
    motherName: 'মোছাঃ নুরজাহান বেগম',
    nid: '9876543210987',
    address: 'বাসা: ১২, রোড: ৩, ব্লক: বি, বনশ্রী, ঢাকা-১২১৯',
    phone: '০১৮১১-৯৮৭৬৫৪',
  },
];

/**
 * Searches investors by name from Google Sheets (or mock data if not configured).
 * @param {string} query - Search term
 * @returns {Promise<Array>}
 */
export async function searchInvestors(query) {
  const { spreadsheetId, apiKey } = GOOGLE_SHEETS_CONFIG;

  if (!spreadsheetId || !apiKey) {
    // Development fallback
    const lower = query.toLowerCase();
    return MOCK_INVESTORS.filter((inv) => inv.name.includes(query) || inv.id.includes(lower));
  }

  const rows = await fetchSheetData(GOOGLE_SHEETS_CONFIG.investorSheetName);
  return rows.filter((row) => row.name?.includes(query));
}

/**
 * Fetches a single investor by their ID.
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
export async function getInvestorById(id) {
  const { spreadsheetId, apiKey } = GOOGLE_SHEETS_CONFIG;

  if (!spreadsheetId || !apiKey) {
    return MOCK_INVESTORS.find((inv) => inv.id === id) || null;
  }

  const rows = await fetchSheetData(GOOGLE_SHEETS_CONFIG.investorSheetName);
  return rows.find((row) => row.id === id) || null;
}

export const investorService = { searchInvestors, getInvestorById };

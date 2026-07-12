// Application-wide configuration constants

export const APP_NAME = 'Deed Automation System';
export const APP_VERSION = '1.0.0';

// Google Sheets integration (to be configured)
export const GOOGLE_SHEETS_CONFIG = {
  spreadsheetId: import.meta.env.VITE_SPREADSHEET_ID || '',
  apiKey: import.meta.env.VITE_GOOGLE_API_KEY || '',
  investorSheetName: 'Investors',
  projectSheetName: 'Projects',
};

// Deed configuration
export const DEED_CONFIG = {
  defaultDeedType: 'mudaraba',
  defaultCurrency: 'BDT',
  printFormat: 'A4',
};

// Navigation routes
export const ROUTES = {
  HOME: '/',
  GENERATE_DEED: '/generate',
  PREVIEW_DEED: '/preview-deed',
};

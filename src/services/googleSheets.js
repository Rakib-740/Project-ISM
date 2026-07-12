import { GOOGLE_SHEETS_CONFIG } from '../constants/config';

/**
 * Low-level Google Sheets API client.
 * All higher-level services should use this module for data access.
 */

const BASE_URL = 'https://sheets.googleapis.com/v4/spreadsheets';

/**
 * Fetches all rows from a given sheet tab.
 * @param {string} sheetName - The tab name in the spreadsheet
 * @returns {Promise<Array<Object>>} Array of row objects (keyed by first-row headers)
 */
export async function fetchSheetData(sheetName) {
  const { spreadsheetId, apiKey } = GOOGLE_SHEETS_CONFIG;

  if (!spreadsheetId || !apiKey) {
    console.warn('[googleSheets] API credentials not configured. Using mock data.');
    return [];
  }

  const range = encodeURIComponent(`${sheetName}!A1:Z1000`);
  const url = `${BASE_URL}/${spreadsheetId}/values/${range}?key=${apiKey}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Google Sheets API error: ${response.statusText}`);
  }

  const json = await response.json();
  const [headers, ...rows] = json.values || [];

  if (!headers) return [];

  return rows.map((row) =>
    headers.reduce((obj, header, index) => {
      obj[header] = row[index] ?? '';
      return obj;
    }, {})
  );
}

import { fetchSheetData } from './googleSheets';
import { GOOGLE_SHEETS_CONFIG } from '../constants/config';
import { PROJECT_LIST } from '../constants/projects';

/**
 * Returns the full list of active projects.
 * Falls back to the static PROJECT_LIST if Google Sheets is not configured.
 * @returns {Promise<Array>}
 */
export async function getAllProjects() {
  const { spreadsheetId, apiKey } = GOOGLE_SHEETS_CONFIG;

  if (!spreadsheetId || !apiKey) {
    return PROJECT_LIST;
  }

  return fetchSheetData(GOOGLE_SHEETS_CONFIG.projectSheetName);
}

/**
 * Fetches a single project by its ID.
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
export async function getProjectById(id) {
  const projects = await getAllProjects();
  return projects.find((proj) => proj.id === id) || null;
}

export const projectService = { getAllProjects, getProjectById };

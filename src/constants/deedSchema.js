// Canonical deed data schema — single source of truth.
// All form components and data transformations should reference this shape.

/**
 * @typedef {Object} InvestorInfo
 * @property {string} id               - Unique identifier
 * @property {string} name             - Full name (Bangla)
 * @property {string} nameEn           - Full name (English)
 * @property {string} fatherName       - Father's name (Bangla)
 * @property {string} motherName       - Mother's name (Bangla)
 * @property {string} nid              - National ID number
 * @property {string} address          - Permanent address (Bangla)
 * @property {string} phone            - Mobile number
 */

/**
 * @typedef {Object} ProjectInfo
 * @property {string} id               - Project identifier
 * @property {string} name             - Project name (Bangla)
 * @property {string} profitRatio      - Expected profit ratio (e.g. "15%")
 * @property {number} tenureMonths     - Investment tenure in months
 */

/**
 * @typedef {Object} InvestmentDetails
 * @property {number} amount           - Investment amount in BDT
 * @property {string} amountInWords    - Amount in Bangla words
 * @property {string} startDate        - Investment start date (ISO)
 * @property {string} endDate          - Investment end date (ISO)
 * @property {string} deedNumber       - Generated deed serial number
 * @property {string} deedDate         - Date deed was issued (ISO)
 */

/**
 * @typedef {Object} DeedData
 * @property {InvestorInfo}     investor   - Investor personal information
 * @property {ProjectInfo}      project    - Related project information
 * @property {InvestmentDetails} investment - Investment financial details
 */

/**
 * Empty deed template — use this as the initial form state.
 * @type {DeedData}
 */
export const EMPTY_DEED = {
  investor: {
    id: '',
    name: '',
    nameEn: '',
    fatherName: '',
    motherName: '',
    nid: '',
    address: '',
    phone: '',
  },
  project: {
    id: '',
    name: '',
    profitRatio: '',
    tenureMonths: 12,
  },
  investment: {
    amount: 0,
    amountInWords: '',
    startDate: '',
    endDate: '',
    deedNumber: '',
    deedDate: '',
  },
};

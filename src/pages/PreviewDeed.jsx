import React from 'react';
import { DeedPreview } from '../components/deed';

/**
 * Developer Preview page.
 * Renders the DeedPreview component as-is for layout testing during development.
 * This route is temporary and not linked from the main user flow.
 */
function PreviewDeed() {
  return (
    <div>
      {/* Page Header */}
      <div className="mb-8 pb-4 border-b border-gray-200">
        <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 text-xs font-medium px-2.5 py-1 rounded-full mb-3">
          <span>🛠</span> Dev Only
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Developer Preview</h1>
        <p className="text-sm text-gray-500 mt-1">
          This page is used to preview the deed template during development.
        </p>
      </div>

      {/* Deed Preview — rendered exactly as-is, no modifications */}
      <DeedPreview />
    </div>
  );
}

export default PreviewDeed;

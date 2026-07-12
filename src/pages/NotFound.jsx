import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../constants/config';
import { Button } from '../components/common';

/**
 * 404 Not Found page — rendered by the router errorElement.
 */
function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center py-16">
      <div className="text-6xl mb-4">🔍</div>
      <h1 className="text-4xl font-bold text-gray-900 mb-2">৪০৪</h1>
      <p className="text-gray-500 mb-6">এই পৃষ্ঠাটি খুঁজে পাওয়া যায়নি।</p>
      <Link to={ROUTES.HOME}>
        <Button variant="secondary">হোমে ফিরে যান</Button>
      </Link>
    </div>
  );
}

export default NotFound;

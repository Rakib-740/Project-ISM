import React from 'react';

/**
 * Full-area loading spinner with optional message.
 * @param {{ message?: string, fullPage?: boolean }} props
 */
function Loading({ message = 'লোড হচ্ছে...', fullPage = false }) {
  const wrapper = fullPage
    ? 'fixed inset-0 flex items-center justify-center bg-white/75 z-50'
    : 'flex flex-col items-center justify-center py-12 gap-3';

  return (
    <div className={wrapper} role="status" aria-label={message}>
      <svg
        className="animate-spin w-8 h-8 text-green-600"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
      </svg>
      {message && <p className="text-sm text-gray-500">{message}</p>}
    </div>
  );
}

export default Loading;

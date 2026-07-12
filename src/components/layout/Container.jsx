import React from 'react';

/**
 * Constrains content to the application's maximum width with horizontal padding.
 * @param {{ children: React.ReactNode, className?: string }} props
 */
function Container({ children, className = '' }) {
  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

export default Container;

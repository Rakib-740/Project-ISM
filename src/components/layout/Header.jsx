import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ROUTES, APP_NAME } from '../../constants/config';

/**
 * Application-wide header with navigation links.
 */
function Header() {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo / Brand */}
          <Link to={ROUTES.HOME} className="flex items-center gap-2 text-gray-900 no-underline">
            <div className="w-8 h-8 bg-green-600 rounded-md flex items-center justify-center">
              <span className="text-white text-sm font-bold">ড</span>
            </div>
            <span className="font-semibold text-base tracking-tight">{APP_NAME}</span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-6">
            <NavLink
              to={ROUTES.HOME}
              end
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? 'text-green-700' : 'text-gray-600 hover:text-gray-900'
                }`
              }
            >
              হোম
            </NavLink>
            <NavLink
              to={ROUTES.GENERATE_DEED}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? 'text-green-700' : 'text-gray-600 hover:text-gray-900'
                }`
              }
            >
              দলিল তৈরি
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;

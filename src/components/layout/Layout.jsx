import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Container from './Container';

/**
 * Root application layout.
 * Renders: Header → Container → Outlet (current page)
 */
function Layout() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className="flex-1 py-8">
        <Container>
          <Outlet />
        </Container>
      </main>
    </div>
  );
}

export default Layout;

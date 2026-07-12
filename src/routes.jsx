import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { Layout } from './components/layout';
import Home from './pages/Home';
import GenerateDeed from './pages/GenerateDeed';
import NotFound from './pages/NotFound';
import PreviewDeed from './pages/PreviewDeed';
import { ROUTES } from './constants/config';

const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: ROUTES.GENERATE_DEED,
        element: <GenerateDeed />,
      },
      {
        path: ROUTES.PREVIEW_DEED,
        element: <PreviewDeed />,
      },
    ],
  },
]);

export default router;

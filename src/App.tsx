import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import RootPage from './pages/RootPage';
import HomePage from './pages/HomePage';
import MovieDetailPage from './pages/MovieDetailPage';
import PlayerPage from './pages/PlayerPage';
import ListPage from './pages/ListPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootPage />,
  },
  {
    path: '/home',
    element: <HomePage />,
  },
  {
    path: '/movie/:imdbID',
    element: <MovieDetailPage />,
  },
  {
    path: '/player/:type/:imdbID',
    element: <PlayerPage />,
  },
  {
    path: '/list/:type',
    element: <ListPage />,
  },
]);

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-900 font-inter">
        <RouterProvider router={router} />
      </div>
    </AuthProvider>
  );
}

export default App;
import { Navigate, Outlet } from 'react-router-dom';
import LoginPage from '../pages/login';
import NotFoundPage from '../pages/notFound';

const EmptyLayout = () => <Outlet />;

export const commonRoutes = [
  {
    path: '/',
    element: <EmptyLayout />,
    children: [
      { index: true, element: <Navigate to="/login" /> },
      { path: 'login', element: <LoginPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
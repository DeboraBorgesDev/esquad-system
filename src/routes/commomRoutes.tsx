import LoginPage from '../pages/login';

export const commonRoutes = [
    {
        path: '/',
        element: <></>,
        children: [
          {
            path: 'login',
            element: <LoginPage />,
          },
        ],
      }
]
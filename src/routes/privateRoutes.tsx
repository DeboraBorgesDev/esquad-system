import HomeLayout from "../layouts/homeLayout";
import HomePage from "../pages/home";


export const privateRoutes = [
    {
        path: '/',
        element: <HomeLayout />,
        children: [
            {
                path: 'home',
                element: (
                  <HomePage/>
                ),
            },

        ]
    }
]
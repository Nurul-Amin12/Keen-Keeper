import { createBrowserRouter } from "react-router";
import RootLayout from "../layout/RootLayout";
import Analysis from "../pages/Analysis/Analysis";
import FriendDetails from "../pages/FriendDetails/FriendDetails";
import HomePage from "../pages/HomePage/HomePage";
import NotFoundPage from "../pages/NotFoundPage/NotFoundPage";
import TimeLine from "../pages/TimeLine/TimeLine";

export const router = createBrowserRouter (
  [
    {
      path: '/',
      element: <RootLayout />,
      children: [
        {
          path: '/',
          element: <HomePage />
        },
        {
          path: '/friendDetails/:id',
          element: <FriendDetails />
        },
        {
          path: '/timeLine',
          element: <TimeLine />
        },
        {
          path: '/Analysis',
          element: <Analysis />
        },
      ],
      errorElement: <NotFoundPage />
    },
  ]
)

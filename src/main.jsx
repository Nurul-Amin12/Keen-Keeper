import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router/dom'
import { createBrowserRouter } from 'react-router'
import RootLayout from './layout/RootLayout'
import HomePage from './pages/HomePage/HomePage'
import FriendDetails from './pages/FriendDetails/FriendDetails'
import TimeLine from './pages/TimeLine/TimeLine'
import Analysis from './pages/Analysis/Analysis'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'

const router = createBrowserRouter (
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
          path: '/friendDetails',
          element: <FriendDetails />
        },
        {
          path: '/timeLine',
          element: <TimeLine />
        },
        {
          path: '/analysis',
          element: <Analysis />
        },
      ],
      errorElement: <NotFoundPage />
    },
  ]
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

import { lazy, Suspense } from 'react'
import ShareInfo from '@/pages/ShareInfo'
// import Friends from '@/pages/Friends'
// import Home from '@/pages/Home'
// import Login from '@/pages/Login'
// import Profile from '@/pages/Profile'
const Home = lazy(() => import('../pages/Home'))
const Friends = lazy(() => import('../pages/Friends'))
const Profile = lazy(() => import('../pages/Profile'))
const Login = lazy(() => import('../pages/Login'))

import { createBrowserRouter, Navigate, Outlet, RouterProvider } from 'react-router'
import useUserStore from '@/stores/userStore'
import userLayout from '@/layouts/userLayout'


const commonPath = [
  { path: '/share', Component: ShareInfo }
]

const guestRouter = createBrowserRouter([
  { path: '/', Component: Login },
  { path: '*', element: <Navigate to='/' /> },
  ...commonPath
])

const userRouter = createBrowserRouter([
  {
    path: '/', Component: userLayout,
    children: [
      { index: true, Component: Home },
      { path: '/friends', Component: Friends },
      { path: '/profile', Component: Profile },
      { path: '*', element: <Navigate to='/' /> },
      ...commonPath
    ]
  }
])

function AppRouter() {
  const user = useUserStore(state => state.user)
  const finalRouter = user ? userRouter : guestRouter
  return (
    <Suspense fallback={<span className="loading loading-spinner text-primary"></span>}>

      <RouterProvider key={user?.id} router={finalRouter} />
    </Suspense>
  )
}


export default AppRouter
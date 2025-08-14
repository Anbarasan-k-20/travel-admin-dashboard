import React from 'react'
import { createBrowserRouter, Outlet, Navigate, useLocation } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Trips from './pages/Trips'
import TripDetails from './pages/TripDetails'
import TripForm from './pages/TripForm'
import Users from './pages/Users'
import NotFound from './pages/NotFound'
import { Sidebar } from './components/Sidebar'
import { Topbar } from './components/Topbar'
import { isAuthed } from './lib/auth'
import { motion } from 'framer-motion'

function RequireAuth({ children }){
  if (!isAuthed()) return <Navigate to="/login" replace />
  return <>{children}</>
}

function MainLayout(){
  const loc = useLocation()
  return (
    <div className="min-h-screen grid md:grid-cols-[16rem_1fr]">
      <Sidebar />
      <div className="flex flex-col">
        <Topbar />
        <main className="p-4 md:p-6 grow">
          <motion.div key={loc.pathname} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
            <Outlet />
          </motion.div>
        </main>
        <footer className="px-4 py-3 text-xs text-gray-500 border-t border-gray-200 dark:border-gray-800">© {new Date().getFullYear()} Travel Agency Admin</footer>
      </div>
    </div>
  )
}

function ErrorBoundary(){ return (<div className="p-6"><h1 className="text-2xl font-semibold mb-2">Something went wrong</h1><p className="text-gray-500">An unexpected error occurred.</p></div>) }

export const router = createBrowserRouter([
  { path: '/', element: <RequireAuth><MainLayout/></RequireAuth>, errorElement: <ErrorBoundary/>, children: [
    { index: true, element: <Navigate to="/dashboard" replace /> },
    { path: 'dashboard', element: <Dashboard /> },
    { path: 'trips', element: <Trips /> },
    { path: 'trips/new', element: <TripForm /> },
    { path: 'trips/:id', element: <TripDetails /> },
    { path: 'trips/:id/edit', element: <TripForm /> },
    { path: 'users', element: <Users /> },
  ] },
  { path: '/login', lazy: () => import('./pages/Auth').then(m => ({ Component: m.Login })) },
  { path: '/register', lazy: () => import('./pages/Auth').then(m => ({ Component: m.Register })) },
  { path: '*', element: <NotFound /> },
])

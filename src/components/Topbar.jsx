import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getSession, clearSession } from '../lib/auth';
import { motion } from 'framer-motion';

export function Topbar() {
  const session = getSession();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearSession();
    navigate('/login'); // use react-router navigation instead of window.location
  };

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="h-14 flex items-center justify-between border-b border-gray-200 dark:border-gray-800 px-4"
    >
      <div className="text-sm text-gray-500">
        <span className="font-medium">Travel Agency</span> / <span>Admin</span>
      </div>

      <div className="flex items-center gap-3">
        {session ? (
          <>
            <span className="text-sm">{session.email}</span>
            <button
              className="px-3 py-2 rounded-xl border hover:bg-gray-100 dark:hover:bg-gray-700"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            className="px-3 py-2 rounded-xl border hover:bg-gray-100 dark:hover:bg-gray-700"
            to="/login"
          >
            Login
          </Link>
        )}
      </div>
    </motion.header>
  );
}

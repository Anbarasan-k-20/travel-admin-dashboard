import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, LayoutDashboard, Plane, Users, Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { motion, AnimatePresence } from 'framer-motion';

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 ${
      isActive ? 'bg-gray-100 dark:bg-gray-700' : ''
    }`;

  return (
    <aside className="md:w-64">
      {/* Mobile menu button */}
      <div className="md:hidden p-2 flex justify-between items-center">
        <span className="text-lg font-semibold">Travel Admin</span>
        <div className="flex gap-2">
          <button
            aria-label="Toggle theme"
            className="p-2 rounded-xl border"
            onClick={toggle}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            className="p-2 rounded-xl border"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Sidebar content */}
      <AnimatePresence>
        {(open || window.innerWidth >= 768) && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.2 }}
            className="p-3 md:p-4 md:block"
          >
            {/* Desktop header */}
            <div className="hidden md:flex mb-4 items-center justify-between">
              <span className="text-lg font-semibold">Travel Admin</span>
              <button
                aria-label="Toggle theme"
                className="p-2 rounded-xl border"
                onClick={toggle}
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>

            {/* Navigation links */}
            <nav aria-label="Sidebar" className="space-y-1">
              <NavLink to="/dashboard" className={linkClass}>
                <LayoutDashboard size={16} /> Dashboard
              </NavLink>
              <NavLink to="/trips" className={linkClass}>
                <Plane size={16} /> Trips
              </NavLink>
              <NavLink to="/users" className={linkClass}>
                <Users size={16} /> Users
              </NavLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}

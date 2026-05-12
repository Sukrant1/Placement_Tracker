/**
 * Sidebar navigation component with active state, icons, and collapse for mobile
 */
import { NavLink } from 'react-router-dom';
import {
  HiOutlineViewGrid,
  HiOutlineViewBoards,
  HiOutlineCollection,
  HiOutlineBell,
  HiOutlineLogout,
  HiOutlineX,
  HiOutlineChartPie,
} from 'react-icons/hi';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { to: '/dashboard', icon: HiOutlineChartPie, label: 'Dashboard' },
  { to: '/kanban', icon: HiOutlineViewBoards, label: 'Kanban Board' },
  { to: '/applications', icon: HiOutlineCollection, label: 'Applications' },
  { to: '/reminders', icon: HiOutlineBell, label: 'Reminders' },
];

export default function Sidebar({ isOpen, onClose }) {
  const { logout, user } = useAuth();

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-dark-800 border-r border-dark-700/50 flex flex-col transition-transform duration-300 ease-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 h-16 border-b border-dark-700/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <HiOutlineViewGrid className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold font-heading gradient-text">PlaceTrack</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-dark-400 hover:text-dark-100 hover:bg-dark-700 lg:hidden transition-default"
            id="sidebar-close-btn"
          >
            <HiOutlineX className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-default ${
                  isActive
                    ? 'bg-primary-500/15 text-primary-400 shadow-sm'
                    : 'text-dark-300 hover:text-dark-100 hover:bg-dark-700/50'
                }`
              }
              id={`nav-${item.label.toLowerCase().replace(/\s/g, '-')}`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* User section */}
        <div className="px-3 py-4 border-t border-dark-700/50">
          <div className="flex items-center gap-3 px-4 py-2 mb-2">
            <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-white">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-dark-100 truncate">{user?.name || 'User'}</p>
              <p className="text-xs text-dark-400 truncate">{user?.email || ''}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-dark-400 hover:text-danger-400 hover:bg-danger-500/10 transition-default"
            id="logout-btn"
          >
            <HiOutlineLogout className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

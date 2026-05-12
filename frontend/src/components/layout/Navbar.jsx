/**
 * Top navbar with hamburger menu, page title, and search
 */
import { HiOutlineMenuAlt2, HiOutlineSearch } from 'react-icons/hi';
import { useLocation } from 'react-router-dom';

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/kanban': 'Kanban Board',
  '/applications': 'Applications',
  '/reminders': 'Reminders',
};

export default function Navbar({ onToggleSidebar }) {
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'PlaceTrack';

  return (
    <header className="sticky top-0 z-30 h-16 glass-strong border-b border-dark-700/30 flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-lg text-dark-400 hover:text-dark-100 hover:bg-dark-700/50 lg:hidden transition-default"
          id="hamburger-btn"
        >
          <HiOutlineMenuAlt2 className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-bold font-heading text-dark-50">{title}</h1>
      </div>
    </header>
  );
}

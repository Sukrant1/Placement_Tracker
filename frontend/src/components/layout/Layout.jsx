/**
 * Main layout wrapper with sidebar and content area
 */
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark-900 gradient-mesh">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content area - offset by sidebar width on large screens */}
      <div
        className="flex flex-col min-h-screen"
        style={{ marginLeft: 0 }}
      >
        {/* Spacer for sidebar on large screens */}
        <style>{`
          @media (min-width: 1024px) {
            .main-content-wrapper {
              margin-left: 256px !important;
            }
          }
        `}</style>
        <div className="main-content-wrapper flex flex-col min-h-screen">
          <Navbar onToggleSidebar={() => setSidebarOpen(true)} />

          <main className="flex-1 p-4 sm:p-6 lg:p-8 animate-fade-in overflow-x-hidden">
            <div className="max-w-[1600px] mx-auto w-full">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

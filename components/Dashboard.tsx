
import React, { useState } from 'react';
import Books from './Books';
import Members from './Members';
import Circulation from './Circulation';
import DashboardContent from './DashboardContent';
import { BookIcon, UsersIcon, HomeIcon, CirculationIcon, LogoutIcon } from './icons';

interface DashboardProps {
  username: string;
  onLogout: () => void;
}

type Page = 'dashboard' | 'books' | 'members' | 'circulation';

const Dashboard: React.FC<DashboardProps> = ({ username, onLogout }) => {
  const [activePage, setActivePage] = useState<Page>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardContent />;
      case 'books':
        return <Books />;
      case 'members':
        return <Members />;
      case 'circulation':
        return <Circulation />;
      default:
        return <DashboardContent />;
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <HomeIcon /> },
    { id: 'books', label: 'Books', icon: <BookIcon /> },
    { id: 'members', label: 'Members', icon: <UsersIcon /> },
    { id: 'circulation', label: 'Circulation', icon: <CirculationIcon /> },
  ];

  const NavLink: React.FC<{page: Page; label: string; icon: React.ReactNode}> = ({ page, label, icon }) => (
    <button
      onClick={() => {
        setActivePage(page);
        setIsSidebarOpen(false);
      }}
      className={`flex items-center w-full p-3 my-1 text-sm rounded-lg transition-colors duration-200 ${
        activePage === page 
        ? 'bg-indigo-600 text-white' 
        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
      }`}
    >
      <span className="w-6 h-6">{icon}</span>
      <span className="ml-4 font-medium">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-30 w-64 px-4 py-8 overflow-y-auto bg-white border-r dark:bg-gray-800 dark:border-gray-700 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:relative md:translate-x-0`}>
        <div className="flex items-center justify-between mb-10">
          <a href="#" className="flex items-center text-2xl font-bold text-gray-800 dark:text-white">
            <BookIcon className="w-8 h-8 text-indigo-600" />
            <span className="ml-2">LibSys</span>
          </a>
          <button className="md:hidden" onClick={() => setIsSidebarOpen(false)}>
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <nav className="flex-1">
          {navItems.map(item => (
            <NavLink key={item.id} page={item.id as Page} label={item.label} icon={item.icon} />
          ))}
        </nav>

        <div className="mt-auto">
           <button
              onClick={onLogout}
              className="flex items-center w-full p-3 my-1 text-sm text-red-500 rounded-lg hover:bg-red-100 dark:hover:bg-red-700 dark:hover:text-white transition-colors duration-200"
            >
              <LogoutIcon />
              <span className="ml-4 font-medium">Logout</span>
            </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-col flex-1 w-full">
        {/* Header */}
        <header className="z-10 py-4 bg-white shadow-md dark:bg-gray-800">
          <div className="container flex items-center justify-between h-full px-6 mx-auto text-indigo-600 dark:text-indigo-300">
            <button className="p-1 mr-5 -ml-1 rounded-md md:hidden focus:outline-none focus:shadow-outline-purple" onClick={() => setIsSidebarOpen(true)} aria-label="Menu">
              <svg className="w-6 h-6" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path></svg>
            </button>
            <div className="flex justify-end flex-1">
                <span className="font-medium text-gray-700 dark:text-gray-200">Welcome, {username}</span>
            </div>
          </div>
        </header>

        <main className="h-full overflow-y-auto">
          <div className="container px-6 py-8 mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

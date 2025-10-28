
import React, { useContext } from 'react';
import { LibraryContext } from '../App';
import { BookIcon, UsersIcon, CirculationIcon, SearchIcon, ReportIcon, BellIcon } from './icons';

const StatCard: React.FC<{ title: string; value: number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="flex items-center p-6 bg-white rounded-lg shadow-md dark:bg-gray-800">
        <div className="p-3 mr-4 text-indigo-500 bg-indigo-100 rounded-full dark:text-indigo-100 dark:bg-indigo-500">
            {icon}
        </div>
        <div>
            <p className="mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
            <p className="text-3xl font-bold text-gray-700 dark:text-gray-200">{value}</p>
        </div>
    </div>
);

const FeatureCard: React.FC<{ title: string; description: string; icon: React.ReactNode }> = ({ title, description, icon }) => (
  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transform hover:-translate-y-1 transition-transform duration-300">
    <div className="flex items-center mb-4">
      <div className="text-indigo-500 mr-3">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white">{title}</h3>
    </div>
    <p className="text-gray-600 dark:text-gray-400 text-sm">{description}</p>
  </div>
);

const DashboardContent: React.FC = () => {
    const { books, members } = useContext(LibraryContext);

    const totalBooks = books.length;
    const borrowedBooks = books.filter(b => !b.available).length;
    const totalMembers = members.length;
    
    return (
        <>
            <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-6">Dashboard Overview</h2>
            
            <div className="grid gap-6 mb-8 md:grid-cols-2 xl:grid-cols-3">
                <StatCard title="Total Books" value={totalBooks} icon={<BookIcon />} />
                <StatCard title="Borrowed Books" value={borrowedBooks} icon={<CirculationIcon />} />
                <StatCard title="Total Members" value={totalMembers} icon={<UsersIcon />} />
            </div>

            <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-6 mt-12">Available Features</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <FeatureCard 
                    title="Book Management" 
                    description="Add, edit, delete, and search books. Manage book details including title, author, ISBN, category, and availability status." 
                    icon={<BookIcon />} 
                />
                <FeatureCard 
                    title="Member Management" 
                    description="Register new members, update member information, and track their borrowing history and current borrowed books." 
                    icon={<UsersIcon />} 
                />
                <FeatureCard 
                    title="Borrow & Return" 
                    description="Process book borrowing and returns. Automatically updates book availability and tracks due dates." 
                    icon={<CirculationIcon />} 
                />
                <FeatureCard 
                    title="Search & Filter" 
                    description="Powerful search functionality to find books by title, author, ISBN, or category. Filter by availability status." 
                    icon={<SearchIcon />} 
                />
                <FeatureCard 
                    title="Reports & Logs" 
                    description="View borrowing history, returned books, active transactions, and generate various library reports." 
                    icon={<ReportIcon />} 
                />
                <FeatureCard 
                    title="Notifications" 
                    description="Get alerts for overdue books and upcoming due dates to keep track of all library activities." 
                    icon={<BellIcon />} 
                />
            </div>
        </>
    );
};

export default DashboardContent;

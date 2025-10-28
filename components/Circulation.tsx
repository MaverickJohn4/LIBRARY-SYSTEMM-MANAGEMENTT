
import React, { useState, useContext, useEffect } from 'react';
import { LibraryContext } from '../App';

const Circulation: React.FC = () => {
    const { books, members, borrowBook, returnBook } = useContext(LibraryContext);
    
    const [borrowMemberId, setBorrowMemberId] = useState('');
    const [borrowBookId, setBorrowBookId] = useState('');
    const [returnBookId, setReturnBookId] = useState('');
    const [message, setMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);

    const availableBooks = books.filter(b => b.available);
    const borrowedBooksList = books.filter(b => !b.available);

    useEffect(() => {
        if(availableBooks.length > 0 && !borrowBookId) setBorrowBookId(availableBooks[0].id);
        if(members.length > 0 && !borrowMemberId) setBorrowMemberId(members[0].id);
        if(borrowedBooksList.length > 0 && !returnBookId) setReturnBookId(borrowedBooksList[0].id);
    }, [availableBooks, members, borrowedBooksList, borrowBookId, borrowMemberId, returnBookId]);

    const showMessage = (text: string, type: 'success' | 'error') => {
        setMessage({ text, type });
        setTimeout(() => setMessage(null), 3000);
    };

    const handleBorrow = (e: React.FormEvent) => {
        e.preventDefault();
        if (!borrowMemberId || !borrowBookId) {
            showMessage('Please select a member and a book.', 'error');
            return;
        }
        borrowBook(borrowMemberId, borrowBookId);
        showMessage('Book borrowed successfully!', 'success');
        setBorrowBookId(availableBooks[1]?.id || ''); // Reset to next available or empty
    };

    const handleReturn = (e: React.FormEvent) => {
        e.preventDefault();
        if (!returnBookId) {
            showMessage('Please select a book to return.', 'error');
            return;
        }
        returnBook(returnBookId);
        showMessage('Book returned successfully!', 'success');
        setReturnBookId(borrowedBooksList[1]?.id || ''); // Reset to next available or empty
    };

    return (
        <div>
            <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-6">Circulation Desk</h2>
            
            {message && (
                <div className={`p-4 mb-4 text-sm rounded-lg ${message.type === 'success' ? 'text-green-800 bg-green-100 dark:bg-green-200 dark:text-green-800' : 'text-red-800 bg-red-100 dark:bg-red-200 dark:text-red-800'}`}>
                    {message.text}
                </div>
            )}

            <div className="grid gap-8 md:grid-cols-2">
                {/* Borrow Section */}
                <div className="p-6 bg-white rounded-lg shadow-md dark:bg-gray-800">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Borrow a Book</h3>
                    <form onSubmit={handleBorrow} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Member</label>
                            <select value={borrowMemberId} onChange={e => setBorrowMemberId(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                                {members.map(member => <option key={member.id} value={member.id}>{member.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Available Book</label>
                            <select value={borrowBookId} onChange={e => setBorrowBookId(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                                {availableBooks.map(book => <option key={book.id} value={book.id}>{book.title}</option>)}
                            </select>
                        </div>
                        <button type="submit" className="w-full px-4 py-2 font-medium tracking-wide text-white capitalize transition-colors duration-200 transform bg-indigo-600 rounded-md hover:bg-indigo-500 focus:outline-none focus:ring focus:ring-indigo-300 focus:ring-opacity-80">
                            Borrow
                        </button>
                    </form>
                </div>

                {/* Return Section */}
                <div className="p-6 bg-white rounded-lg shadow-md dark:bg-gray-800">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Return a Book</h3>
                    <form onSubmit={handleReturn} className="space-y-4">
                         <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Borrowed Book</label>
                            <select value={returnBookId} onChange={e => setReturnBookId(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                                {borrowedBooksList.map(book => <option key={book.id} value={book.id}>{book.title}</option>)}
                            </select>
                        </div>
                        <button type="submit" className="w-full px-4 py-2 font-medium tracking-wide text-white capitalize transition-colors duration-200 transform bg-green-600 rounded-md hover:bg-green-500 focus:outline-none focus:ring focus:ring-green-300 focus:ring-opacity-80">
                            Return
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Circulation;

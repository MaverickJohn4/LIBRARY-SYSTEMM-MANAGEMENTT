
import React, { useState, useMemo, useCallback } from 'react';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import { Book, Member } from './types';
import { INITIAL_BOOKS, INITIAL_MEMBERS } from './data/mockData';

export const LibraryContext = React.createContext<{
  books: Book[];
  members: Member[];
  addBook: (book: Omit<Book, 'id' | 'available'>) => void;
  updateBook: (book: Book) => void;
  deleteBook: (bookId: string) => void;
  addMember: (member: Omit<Member, 'id' | 'borrowedBooks'>) => void;
  updateMember: (member: Member) => void;
  deleteMember: (memberId: string) => void;
  borrowBook: (memberId: string, bookId: string) => void;
  returnBook: (bookId: string) => void;
}>({
  books: [],
  members: [],
  addBook: () => {},
  updateBook: () => {},
  deleteBook: () => {},
  addMember: () => {},
  updateMember: () => {},
  deleteMember: () => {},
  borrowBook: () => {},
  returnBook: () => {},
});

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(sessionStorage.getItem('isLoggedIn') === 'true');
  const [username, setUsername] = useState<string>(sessionStorage.getItem('username') || '');

  const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS);
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);

  const handleLogin = (user: string) => {
    sessionStorage.setItem('isLoggedIn', 'true');
    sessionStorage.setItem('username', user);
    setUsername(user);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('username');
    setIsAuthenticated(false);
    setUsername('');
  };

  const addBook = useCallback((book: Omit<Book, 'id' | 'available'>) => {
    setBooks(prev => [...prev, { ...book, id: Date.now().toString(), available: true }]);
  }, []);

  const updateBook = useCallback((updatedBook: Book) => {
    setBooks(prev => prev.map(book => book.id === updatedBook.id ? updatedBook : book));
  }, []);

  const deleteBook = useCallback((bookId: string) => {
    setBooks(prev => prev.filter(book => book.id !== bookId));
  }, []);

  const addMember = useCallback((member: Omit<Member, 'id' | 'borrowedBooks'>) => {
    setMembers(prev => [...prev, { ...member, id: Date.now().toString(), borrowedBooks: [] }]);
  }, []);

  const updateMember = useCallback((updatedMember: Member) => {
    setMembers(prev => prev.map(member => member.id === updatedMember.id ? updatedMember : member));
  }, []);

  const deleteMember = useCallback((memberId: string) => {
    setMembers(prev => prev.filter(member => member.id !== memberId));
  }, []);

  const borrowBook = useCallback((memberId: string, bookId: string) => {
    setBooks(prev => prev.map(book => 
      book.id === bookId ? { ...book, available: false } : book
    ));
    setMembers(prev => prev.map(member => 
      member.id === memberId ? { ...member, borrowedBooks: [...member.borrowedBooks, bookId] } : member
    ));
  }, []);

  const returnBook = useCallback((bookId: string) => {
    setBooks(prev => prev.map(book => 
      book.id === bookId ? { ...book, available: true } : book
    ));
    setMembers(prev => prev.map(member => 
      member.borrowedBooks.includes(bookId) 
        ? { ...member, borrowedBooks: member.borrowedBooks.filter(id => id !== bookId) } 
        : member
    ));
  }, []);

  const contextValue = useMemo(() => ({
    books,
    members,
    addBook,
    updateBook,
    deleteBook,
    addMember,
    updateMember,
    deleteMember,
    borrowBook,
    returnBook,
  }), [books, members, addBook, updateBook, deleteBook, addMember, updateMember, deleteMember, borrowBook, returnBook]);

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <LibraryContext.Provider value={contextValue}>
      <Dashboard username={username} onLogout={handleLogout} />
    </LibraryContext.Provider>
  );
};

export default App;

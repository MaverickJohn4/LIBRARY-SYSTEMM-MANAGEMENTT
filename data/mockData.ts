
import { Book, Member } from '../types';

export const INITIAL_BOOKS: Book[] = [
  { id: '1', title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', isbn: '978-0618640157', category: 'Fantasy', available: true },
  { id: '2', title: 'Pride and Prejudice', author: 'Jane Austen', isbn: '978-0141439518', category: 'Romance', available: true },
  { id: '3', title: 'To Kill a Mockingbird', author: 'Harper Lee', isbn: '978-0061120084', category: 'Fiction', available: false },
  { id: '4', title: '1984', author: 'George Orwell', isbn: '978-0451524935', category: 'Dystopian', available: true },
  { id: '5', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '978-0743273565', category: 'Fiction', available: true },
  { id: '6', title: 'The Catcher in the Rye', author: 'J.D. Salinger', isbn: '978-0316769488', category: 'Fiction', available: false },
  { id: '7', title: 'Dune', author: 'Frank Herbert', isbn: '978-0441013593', category: 'Sci-Fi', available: true },
  { id: '8', title: 'The Hobbit', author: 'J.R.R. Tolkien', isbn: '978-0618260300', category: 'Fantasy', available: true },
];

export const INITIAL_MEMBERS: Member[] = [
  { id: '101', name: 'Alice Johnson', email: 'alice@example.com', borrowedBooks: ['3'] },
  { id: '102', name: 'Bob Smith', email: 'bob@example.com', borrowedBooks: ['6'] },
  { id: '103', name: 'Charlie Brown', email: 'charlie@example.com', borrowedBooks: [] },
  { id: '104', name: 'Diana Prince', email: 'diana@example.com', borrowedBooks: [] },
];

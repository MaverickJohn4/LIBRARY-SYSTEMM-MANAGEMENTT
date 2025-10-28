
export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  available: boolean;
}

export interface Member {
  id:string;
  name: string;
  email: string;
  borrowedBooks: string[]; // Array of book IDs
}

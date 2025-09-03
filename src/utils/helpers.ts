import { Book, BookStatus } from '../types';

export const getStatusLabel = (status: BookStatus): string => {
  const labels = {
    READING: '在读',
    FINISHED: '已读',
    WISHLIST: '想读'
  };
  return labels[status];
};

export const getStatusColor = (status: BookStatus): string => {
  const colors = {
    READING: 'bg-blue-100 text-blue-800',
    FINISHED: 'bg-green-100 text-green-800',
    WISHLIST: 'bg-yellow-100 text-yellow-800'
  };
  return colors[status];
};

export const filterBooks = (books: Book[], search: string, status: BookStatus | "ALL"): Book[] => {
  return books.filter(book => {
    const matchesSearch = !search || 
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase()) ||
      book.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));
    
    const matchesStatus = status === "ALL" || book.status === status;
    
    return matchesSearch && matchesStatus;
  });
};

export const getReadingBooks = (books: Book[]): Book[] => {
  return books.filter(book => book.status === "READING").slice(0, 3);
};

export const getBookStats = (books: Book[]) => {
  return {
    total: books.length,
    reading: books.filter(book => book.status === "READING").length,
    finished: books.filter(book => book.status === "FINISHED").length,
    wishlist: books.filter(book => book.status === "WISHLIST").length
  };
};

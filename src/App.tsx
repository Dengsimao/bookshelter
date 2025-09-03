import React, { useState, useEffect } from 'react';
import { Book, BookStatus, FilterState } from './types';
import { generateId } from './utils/storage';
import { filterBooks, getReadingBooks, getBookStats } from './utils/helpers';
import { listBooks, createBook, updateBook, deleteBook as deleteBookApi } from './services/books';

// Components
import BookForm from './components/BookForm';
import BookCard from './components/BookCard';
import DeleteConfirm from './components/DeleteConfirm';
import SearchBar from './components/SearchBar';
import StatusTabs from './components/StatusTabs';
import ViewToggle from './components/ViewToggle';
import ReadingBanner from './components/ReadingBanner';
import StatsBar from './components/StatsBar';

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState<FilterState>({
    search: '',
    status: 'ALL'
  });
  
  // Modal states
  const [isBookFormOpen, setIsBookFormOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [deletingBook, setDeletingBook] = useState<Book | null>(null);

  // Load books from Supabase on component mount
  useEffect(() => {
    (async () => {
      try {
        const data = await listBooks();
        setBooks(data);
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error('Failed to load books from Supabase', e);
      }
    })();
  }, []);

  const filteredBooks = filterBooks(books, filter.search, filter.status);
  const readingBooks = getReadingBooks(books);
  const stats = getBookStats(books);

  const handleAddBook = () => {
    setEditingBook(null);
    setIsBookFormOpen(true);
  };

  const handleEditBook = (book: Book) => {
    setEditingBook(book);
    setIsBookFormOpen(true);
  };

  const handleDeleteBook = (book: Book) => {
    setDeletingBook(book);
    setIsDeleteConfirmOpen(true);
  };

  const handleSaveBook = async (bookData: Book) => {
    try {
      if (editingBook) {
        const updated = await updateBook({ ...bookData, id: editingBook.id });
        setBooks(prev => prev.map(book => book.id === editingBook.id ? updated : book));
      } else {
        const toCreate: Book = { ...bookData, id: generateId() };
        const created = await createBook(toCreate);
        setBooks(prev => [created, ...prev]);
      }
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error('Failed to save book', e);
    } finally {
      setIsBookFormOpen(false);
      setEditingBook(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingBook) return;
    try {
      await deleteBookApi(deletingBook.id);
      setBooks(prev => prev.filter(book => book.id !== deletingBook.id));
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error('Failed to delete book', e);
    } finally {
      setIsDeleteConfirmOpen(false);
      setDeletingBook(null);
    }
  };

  const handleUpdateProgress = async (book: Book, progress: number) => {
    try {
      const updated = await updateBook({ ...book, progress });
      setBooks(prev => prev.map(b => b.id === book.id ? updated : b));
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error('Failed to update progress', e);
    }
  };

  const handleSearchChange = (search: string) => {
    setFilter(prev => ({ ...prev, search }));
  };

  const handleStatusChange = (status: BookStatus | "ALL") => {
    setFilter(prev => ({ ...prev, status }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">我的书架</h1>
              <p className="text-gray-600 mt-1">管理你的阅读世界</p>
            </div>
            <button
              onClick={handleAddBook}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-sm font-medium"
            >
              添加书籍
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 pb-20">
        {/* Reading Banner */}
        <ReadingBanner 
          books={readingBooks} 
          onUpdateProgress={handleUpdateProgress}
        />

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <div className="flex-1 w-full lg:w-auto">
              <SearchBar
                value={filter.search}
                onChange={handleSearchChange}
              />
            </div>
            <div className="flex items-center gap-4">
              <ViewToggle
                viewMode={viewMode}
                onViewModeChange={setViewMode}
              />
            </div>
          </div>
          
          <div className="mt-6">
            <StatusTabs
              activeStatus={filter.status}
              onStatusChange={handleStatusChange}
              counts={stats}
            />
          </div>
        </div>

        {/* Books Grid/List */}
        {filteredBooks.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {filter.search || filter.status !== 'ALL' ? '没有找到匹配的书籍' : '还没有添加任何书籍'}
            </h3>
            <p className="text-gray-600 mb-4">
              {filter.search || filter.status !== 'ALL' 
                ? '尝试调整搜索条件或筛选器' 
                : '点击"添加书籍"开始建立你的书架'
              }
            </p>
            {(!filter.search && filter.status === 'ALL') && (
              <button
                onClick={handleAddBook}
                className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                添加第一本书
              </button>
            )}
          </div>
        ) : (
          <div className={
            viewMode === 'grid' 
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'space-y-4'
          }>
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                viewMode={viewMode}
                onEdit={handleEditBook}
                onDelete={handleDeleteBook}
              />
            ))}
          </div>
        )}
      </main>

      {/* Stats Bar */}
      <StatsBar stats={stats} onAddBook={handleAddBook} />

      {/* Modals */}
      <BookForm
        book={editingBook ?? undefined}
        isOpen={isBookFormOpen}
        onClose={() => {
          setIsBookFormOpen(false);
          setEditingBook(null);
        }}
        onSave={handleSaveBook}
      />

      <DeleteConfirm
        book={deletingBook}
        isOpen={isDeleteConfirmOpen}
        onClose={() => {
          setIsDeleteConfirmOpen(false);
          setDeletingBook(null);
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}

export default App;

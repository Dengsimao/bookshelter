import React from 'react';
import { BookOpen, TrendingUp } from 'lucide-react';
import { Book } from '../types';

interface ReadingBannerProps {
  books: Book[];
  onUpdateProgress: (book: Book, progress: number) => void;
}

const ReadingBanner: React.FC<ReadingBannerProps> = ({ books, onUpdateProgress }) => {
  if (books.length === 0) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-xl p-6 mb-6 border border-primary-100">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-5 h-5 text-primary-600" />
        <h2 className="text-lg font-semibold text-gray-900">正在阅读</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {books.map((book) => (
          <div key={book.id} className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                {book.cover ? (
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="w-12 h-16 object-cover rounded border"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      target.nextElementSibling?.classList.remove('hidden');
                    }}
                  />
                ) : null}
                <div className={`w-12 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded border flex items-center justify-center ${book.cover ? 'hidden' : ''}`}>
                  <BookOpen className="w-6 h-6 text-primary-600" />
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 mb-1">
                  {book.title}
                </h3>
                <p className="text-gray-600 text-xs mb-2">{book.author}</p>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>阅读进度</span>
                    <span>{book.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${book.progress}%` }}
                    />
                  </div>
                  
                  <div className="flex gap-1">
                    {[25, 50, 75, 100].map((progress) => (
                      <button
                        key={progress}
                        onClick={() => onUpdateProgress(book, progress)}
                        className={`px-2 py-1 text-xs rounded transition-colors ${
                          book.progress >= progress
                            ? 'bg-primary-100 text-primary-700'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {progress}%
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReadingBanner;

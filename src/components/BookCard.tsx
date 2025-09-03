import React, { useState } from 'react';
import { Edit, Trash2, MoreVertical, BookOpen } from 'lucide-react';
import { Book } from '../types';
import { getStatusLabel, getStatusColor } from '../utils/helpers';

interface BookCardProps {
  book: Book;
  viewMode: 'grid' | 'list';
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, viewMode, onEdit, onDelete }) => {
  const [showActions, setShowActions] = useState(false);

  const handleEdit = () => {
    onEdit(book);
    setShowActions(false);
  };

  const handleDelete = () => {
    onDelete(book);
    setShowActions(false);
  };

  if (viewMode === 'list') {
    return (
      <div 
        className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow relative"
        onMouseEnter={() => setShowActions(true)}
        onMouseLeave={() => setShowActions(false)}
      >
        <div className="flex items-center gap-4">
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
            <h3 className="text-lg font-semibold text-gray-900 truncate">{book.title}</h3>
            <p className="text-gray-600 text-sm">{book.author}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(book.status)}`}>
                {getStatusLabel(book.status)}
              </span>
              {book.tags.length > 0 && (
                <div className="flex gap-1">
                  {book.tags.slice(0, 2).map((tag, index) => (
                    <span key={index} className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">
                      {tag}
                    </span>
                  ))}
                  {book.tags.length > 2 && (
                    <span className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">
                      +{book.tags.length - 2}
                    </span>
                  )}
                </div>
              )}
            </div>
            {book.status === 'READING' && (
              <div className="mt-2">
                <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                  <span>阅读进度</span>
                  <span>{book.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${book.progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {showActions && (
          <div className="absolute top-2 right-2 flex gap-1">
            <button
              onClick={handleEdit}
              className="p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
              title="编辑"
            >
              <Edit className="w-4 h-4 text-gray-600" />
            </button>
            <button
              onClick={handleDelete}
              className="p-2 bg-white rounded-lg shadow-md hover:bg-red-50 transition-colors"
              title="删除"
            >
              <Trash2 className="w-4 h-4 text-red-600" />
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-200 relative group"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="aspect-[3/4] relative">
        {book.cover ? (
          <img
            src={book.cover}
            alt={book.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              target.nextElementSibling?.classList.remove('hidden');
            }}
          />
        ) : null}
        <div className={`absolute inset-0 bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center ${book.cover ? 'hidden' : ''}`}>
          <BookOpen className="w-16 h-16 text-primary-600" />
        </div>
        
        <div className="absolute top-2 left-2">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(book.status)}`}>
            {getStatusLabel(book.status)}
          </span>
        </div>

        {showActions && (
          <div className="absolute top-2 right-2 flex gap-1">
            <button
              onClick={handleEdit}
              className="p-2 bg-white bg-opacity-90 rounded-lg shadow-md hover:bg-opacity-100 transition-all"
              title="编辑"
            >
              <Edit className="w-4 h-4 text-gray-600" />
            </button>
            <button
              onClick={handleDelete}
              className="p-2 bg-white bg-opacity-90 rounded-lg shadow-md hover:bg-red-50 hover:bg-opacity-100 transition-all"
              title="删除"
            >
              <Trash2 className="w-4 h-4 text-red-600" />
            </button>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-lg mb-1 line-clamp-2">{book.title}</h3>
        <p className="text-gray-600 text-sm mb-3">{book.author}</p>
        
        {book.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {book.tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">
                {tag}
              </span>
            ))}
            {book.tags.length > 3 && (
              <span className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">
                +{book.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {book.status === 'READING' && (
          <div>
            <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
              <span>阅读进度</span>
              <span>{book.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${book.progress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookCard;

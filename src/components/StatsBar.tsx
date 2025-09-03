import React from 'react';
import { Plus, BookOpen, CheckCircle, Heart } from 'lucide-react';

interface StatsBarProps {
  stats: {
    total: number;
    reading: number;
    finished: number;
    wishlist: number;
  };
  onAddBook: () => void;
}

const StatsBar: React.FC<StatsBarProps> = ({ stats, onAddBook }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-600">总计</span>
              <span className="text-sm font-semibold text-gray-900">{stats.total}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">在读</span>
              <span className="text-sm font-semibold text-gray-900">{stats.reading}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">已读</span>
              <span className="text-sm font-semibold text-gray-900">{stats.finished}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-sm text-gray-600">想读</span>
              <span className="text-sm font-semibold text-gray-900">{stats.wishlist}</span>
            </div>
          </div>
          
          <button
            onClick={onAddBook}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm font-medium">快速添加</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StatsBar;

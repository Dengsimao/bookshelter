import React from 'react';
import { BookStatus } from '../types';
import { getStatusLabel } from '../utils/helpers';

interface StatusTabsProps {
  activeStatus: BookStatus | "ALL";
  onStatusChange: (status: BookStatus | "ALL") => void;
  counts: {
    total: number;
    reading: number;
    finished: number;
    wishlist: number;
  };
}

const StatusTabs: React.FC<StatusTabsProps> = ({ activeStatus, onStatusChange, counts }) => {
  const tabs = [
    { key: "ALL" as const, label: "全部", count: counts.total },
    { key: "READING" as const, label: getStatusLabel("READING"), count: counts.reading },
    { key: "FINISHED" as const, label: getStatusLabel("FINISHED"), count: counts.finished },
    { key: "WISHLIST" as const, label: getStatusLabel("WISHLIST"), count: counts.wishlist },
  ];

  return (
    <div className="border-b border-gray-200">
      <nav className="-mb-px flex space-x-8">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => onStatusChange(tab.key)}
            className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
              activeStatus === tab.key
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            {tab.label}
            <span className={`ml-2 py-0.5 px-2 rounded-full text-xs ${
              activeStatus === tab.key
                ? 'bg-primary-100 text-primary-600'
                : 'bg-gray-100 text-gray-600'
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default StatusTabs;

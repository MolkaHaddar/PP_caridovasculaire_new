import React from 'react';
import { HeartIcon } from './icons/HeartIcon';

const Header: React.FC = () => {
  return (
    <header className="w-full text-center py-4">
      <div className="flex items-center justify-center gap-3">
        <HeartIcon className="w-8 h-8 text-red-500" />
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
          Cardiovascular AI Risk Analyzer
        </h1>
      </div>
    </header>
  );
};

export default Header;
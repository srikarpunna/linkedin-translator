'use client';

import { Link2 } from 'lucide-react';

interface HeaderProps {
  activeTab: 'translator' | 'generator';
  onTabChange: (tab: 'translator' | 'generator') => void;
}

export default function Header({ activeTab, onTabChange }: HeaderProps) {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-linkedin-blue">
              <Link2 className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-text-primary">LinkedLingo</h1>
              <p className="text-sm text-text-secondary">Google Translate for Corporate BS</p>
            </div>
          </div>

          <nav className="flex gap-2">
            <button
              onClick={() => onTabChange('translator')}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'translator'
                  ? 'bg-linkedin-blue text-white'
                  : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
              }`}
            >
              Translator
            </button>
            <button
              onClick={() => onTabChange('generator')}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'generator'
                  ? 'bg-linkedin-blue text-white'
                  : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
              }`}
            >
              Post Generator
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}

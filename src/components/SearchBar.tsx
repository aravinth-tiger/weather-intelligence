import React, { useState } from 'react';
import { Search, Loader2, MapPin, X } from 'lucide-react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
  currentCityName?: string;
}

const POPULAR_CITIES = ['San Francisco', 'London', 'Tokyo', 'Paris', 'New York', 'Sydney'];

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading, currentCityName }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleQuickSelect = (city: string) => {
    setQuery(city);
    onSearch(city);
  };

  const handleClear = () => {
    setQuery('');
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="relative flex items-center">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search city (e.g. San Francisco, Tokyo, London)..."
            className="w-full pl-11 pr-32 py-3 bg-slate-100 hover:bg-slate-100/80 focus:bg-white border border-transparent focus:border-sky-300 rounded-full text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-sky-100 shadow-inner transition-all duration-200"
          />
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-sky-500 transition-colors">
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin text-sky-500" />
            ) : (
              <Search className="w-4 h-4" />
            )}
          </div>
          {query.trim() && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-24 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 rounded-full cursor-pointer transition-colors"
              title="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 px-4 py-2 bg-sky-500 hover:bg-sky-600 disabled:opacity-50 text-white font-medium text-xs rounded-full shadow-sm hover:shadow-md active:scale-95 transition-all duration-150 flex items-center gap-1.5 cursor-pointer"
          >
            <span>Search</span>
          </button>
        </div>
      </form>

      {/* Quick Location Pills */}
      <div className="mt-2.5 flex items-center justify-center gap-1.5 flex-wrap">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mr-1 flex items-center gap-0.5">
          <MapPin className="w-3 h-3" /> Quick:
        </span>
        {POPULAR_CITIES.map((city) => {
          const isActive = currentCityName?.toLowerCase() === city.toLowerCase();
          return (
            <button
              key={city}
              type="button"
              onClick={() => handleQuickSelect(city)}
              className={`px-2.5 py-1 rounded-full text-xs transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-sky-500 text-white font-semibold shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium'
              }`}
            >
              {city}
            </button>
          );
        })}
      </div>
    </div>
  );
};

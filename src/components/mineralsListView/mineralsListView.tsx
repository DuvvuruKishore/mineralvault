'use client';

import { useEffect, useState, useCallback } from 'react';
import { useMineralStore } from '@/stores/useMineralStore';
import { MineralCard } from '@/components/mineralCard/mineralCard';
import { MineralCardSkeleton } from '@/components/skeleton/skeleton';
import { commonStyles } from '@/styles/common';
import { MINERAL_CATEGORIES } from '@/constants/minerals';
import classnames from 'classnames';

export const MineralsListView = () => {
  const { minerals, totalCount, isLoading, filters, fetchMinerals, setFilter, resetFilters } = useMineralStore();
  const [searchInput, setSearchInput] = useState('');

  useEffect(() => {
    fetchMinerals();
  }, [filters, fetchMinerals]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFilter('search', searchInput);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput, setFilter]);

  const categories = [
    { value: 'all', label: 'All' },
    ...Object.entries(MINERAL_CATEGORIES).map(([key, val]) => ({ value: key, label: val.label })),
  ];

  const sortOptions = [
    { value: 'marketCap', label: 'Market Cap' },
    { value: 'price', label: 'Price' },
    { value: 'change', label: '24h Change' },
    { value: 'volume', label: 'Volume' },
    { value: 'name', label: 'Name' },
  ];

  return (
    <div className={commonStyles.container}>
      <div className="pt-8 pb-6">
        <h1 className="text-4xl font-bold text-white mb-3">
          All <span className={commonStyles.gradientText}>Minerals</span>
        </h1>
        <p className="text-gray-400">Explore {totalCount} minerals with real-time pricing data</p>
      </div>

      {/* Filters */}
      <div className="mb-8 space-y-4">
        {/* Search */}
        <div className="relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <input
            type="text"
            placeholder="Search minerals by name, symbol, or description..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/25 transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setFilter('category', cat.value)}
                className={classnames(
                  'px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200',
                  filters.category === cat.value
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800/50 border border-transparent',
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-gray-500 text-xs">Sort by:</span>
            <select
              value={filters.sortBy}
              onChange={(e) => setFilter('sortBy', e.target.value)}
              className="bg-gray-800/50 border border-gray-700/50 rounded-lg px-3 py-2 text-sm text-gray-300 focus:outline-none focus:border-amber-500/50"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <button
              onClick={() => setFilter('sortDir', filters.sortDir === 'asc' ? 'desc' : 'asc')}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800/50 transition-colors"
            >
              <svg className={classnames('w-4 h-4 transition-transform', filters.sortDir === 'asc' && 'rotate-180')} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-12">
        {isLoading ? (
          Array.from({ length: 8 }).map((_, i) => <MineralCardSkeleton key={i} />)
        ) : minerals.length === 0 ? (
          <div className="col-span-full text-center py-16">
            <svg className="w-16 h-16 text-gray-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <h3 className="text-white text-lg font-medium mb-2">No minerals found</h3>
            <p className="text-gray-400 mb-4">Try adjusting your search or filters</p>
            <button onClick={resetFilters} className="text-amber-400 hover:text-amber-300 text-sm font-medium">
              Reset Filters
            </button>
          </div>
        ) : (
          minerals.map((mineral) => (
            <MineralCard key={mineral.id} mineral={mineral} />
          ))
        )}
      </div>
    </div>
  );
};

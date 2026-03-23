'use client';

import { useEffect, useState } from 'react';
import { useWatchlistStore } from '@/stores/useWatchlistStore';
import { useMineralStore } from '@/stores/useMineralStore';
import { MineralCard } from '@/components/mineralCard/mineralCard';
import { MineralCardSkeleton } from '@/components/skeleton/skeleton';
import { commonStyles } from '@/styles/common';
import type { Mineral } from '@/interfaces/mineral';
import Link from 'next/link';

export const WatchlistView = () => {
  const { items } = useWatchlistStore();
  const { minerals, fetchMinerals, isLoading } = useMineralStore();
  const [watchlistMinerals, setWatchlistMinerals] = useState<Mineral[]>([]);

  useEffect(() => {
    fetchMinerals();
  }, [fetchMinerals]);

  useEffect(() => {
    if (minerals.length > 0) {
      const watchedIds = items.map((i) => i.mineralId);
      setWatchlistMinerals(minerals.filter((m) => watchedIds.includes(m.id)));
    }
  }, [minerals, items]);

  const isEmpty = items.length === 0;

  return (
    <div className={commonStyles.container}>
      <div className="pt-8 pb-6">
        <h1 className="text-4xl font-bold text-white mb-3">
          My <span className={commonStyles.gradientText}>Watchlist</span>
        </h1>
        <p className="text-gray-400">
          {isEmpty ? 'Track your favorite minerals' : `Watching ${items.length} mineral${items.length > 1 ? 's' : ''}`}
        </p>
      </div>

      {isEmpty ? (
        <div className="text-center py-20">
          <svg className="w-20 h-20 text-gray-600 mx-auto mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
          </svg>
          <h3 className="text-white text-xl font-semibold mb-2">Your watchlist is empty</h3>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Start adding minerals to your watchlist to track their prices and get personalized insights.
          </p>
          <Link
            href="/minerals"
            className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-xl font-medium hover:bg-amber-500/30 transition-all"
          >
            Explore Minerals
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-12">
          {isLoading ? (
            Array.from({ length: items.length }).map((_, i) => <MineralCardSkeleton key={i} />)
          ) : (
            watchlistMinerals.map((mineral) => (
              <MineralCard key={mineral.id} mineral={mineral} />
            ))
          )}
        </div>
      )}
    </div>
  );
};

'use client';

import type { MineralNews } from '@/interfaces/mineral';
import { getRelativeTime } from '@/utils/formatters';

interface NewsListProps {
  news: MineralNews[];
}

const SENTIMENT_STYLES = {
  bullish: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  bearish: 'bg-red-500/10 text-red-400 border-red-500/20',
  neutral: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
};

export const NewsList = ({ news }: NewsListProps) => {
  return (
    <div className="space-y-4">
      {news.map((article) => (
        <div
          key={article.id}
          className="bg-gray-900/50 rounded-xl p-4 hover:bg-gray-900/70 transition-colors cursor-pointer"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h4 className="text-white text-sm font-medium hover:text-amber-400 transition-colors">
                {article.title}
              </h4>
              <p className="text-gray-400 text-xs mt-1 line-clamp-2">{article.summary}</p>
              <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                <span>{article.source}</span>
                <span>·</span>
                <span>{getRelativeTime(article.publishedAt)}</span>
              </div>
            </div>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${SENTIMENT_STYLES[article.sentiment]}`}>
              {article.sentiment}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

'use client';

import { dashboardStyles as styles } from '@/styles/dashboard';
import type { InsightArticle } from '@/interfaces/market';
import { getRelativeTime } from '@/utils/formatters';

interface InsightCardProps {
  article: InsightArticle;
}

const CATEGORY_GRADIENTS: Record<string, string> = {
  analysis: 'from-blue-600/20 to-purple-600/20',
  forecast: 'from-amber-600/20 to-orange-600/20',
  report: 'from-emerald-600/20 to-teal-600/20',
  news: 'from-pink-600/20 to-rose-600/20',
};

export const InsightCard = ({ article }: InsightCardProps) => {
  const gradient = CATEGORY_GRADIENTS[article.category] || CATEGORY_GRADIENTS.news;

  return (
    <div className={styles.insightCard}>
      <div className={`${styles.insightImage} bg-gradient-to-br ${gradient}`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-12 h-12 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
          </svg>
        </div>
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm text-white text-xs font-medium capitalize">
            {article.category}
          </span>
        </div>
      </div>
      <div className={styles.insightBody}>
        <div className={styles.insightCategory}>{article.category}</div>
        <h3 className={styles.insightTitle}>{article.title}</h3>
        <p className={styles.insightSummary}>{article.summary}</p>
        <div className={styles.insightMeta}>
          <span>{article.author}</span>
          <span>·</span>
          <span>{article.readTime} min read</span>
          <span>·</span>
          <span>{getRelativeTime(article.publishedAt)}</span>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {article.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-full bg-gray-700/50 text-gray-400 text-xs">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

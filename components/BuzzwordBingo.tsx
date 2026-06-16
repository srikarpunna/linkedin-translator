'use client';

import { motion } from 'framer-motion';
import { BUZZWORD_CATEGORIES, CATEGORY_STYLES } from '@/lib/constants';
import type { BuzzwordCategory } from '@/lib/types';

interface BuzzwordBingoProps {
  buzzwords: string[];
}

function getCategory(word: string): BuzzwordCategory {
  const lower = word.toLowerCase();
  for (const [key, category] of Object.entries(BUZZWORD_CATEGORIES)) {
    if (lower.includes(key)) return category;
  }
  return 'corporate-jargon';
}

export default function BuzzwordBingo({ buzzwords }: BuzzwordBingoProps) {
  if (!buzzwords.length) return null;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center gap-2">
        <span className="text-lg">🎯</span>
        <h3 className="text-sm font-semibold text-text-primary">
          {buzzwords.length} buzzword{buzzwords.length !== 1 ? 's' : ''} detected
        </h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {buzzwords.map((word, index) => {
          const category = getCategory(word);
          const style = CATEGORY_STYLES[category];

          return (
            <motion.span
              key={`${word}-${index}`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.05, type: 'spring', stiffness: 300 }}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${style.bg} ${style.text}`}
            >
              <span>{style.emoji}</span>
              {word}
            </motion.span>
          );
        })}
      </div>
    </div>
  );
}

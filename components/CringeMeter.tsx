'use client';

import { motion } from 'framer-motion';
import { CRINGE_LABELS } from '@/lib/constants';
import type { CringeLabel } from '@/lib/types';

interface CringeMeterProps {
  score: number;
  label: CringeLabel;
}

function getCringeColor(score: number): string {
  if (score <= CRINGE_LABELS.low.max) return CRINGE_LABELS.low.color;
  if (score <= CRINGE_LABELS.mild.max) return CRINGE_LABELS.mild.color;
  if (score <= CRINGE_LABELS.peak.max) return CRINGE_LABELS.peak.color;
  if (score <= CRINGE_LABELS.chief.max) return CRINGE_LABELS.chief.color;
  return CRINGE_LABELS.ceo.color;
}

export default function CringeMeter({ score, label }: CringeMeterProps) {
  const color = getCringeColor(score);
  const percentage = Math.min(100, Math.max(0, score));

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text-primary">Cringe Score™</h3>
        <motion.span
          key={score}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-2xl font-bold"
          style={{ color }}
        >
          {score}/100
        </motion.span>
      </div>

      <div className="relative h-4 overflow-hidden rounded-full bg-gray-100">
        <motion.div
          className="absolute left-0 top-0 h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>

      <motion.p
        key={label}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-3 text-center text-sm font-medium"
        style={{ color }}
      >
        {label} 🏆
      </motion.p>
    </div>
  );
}

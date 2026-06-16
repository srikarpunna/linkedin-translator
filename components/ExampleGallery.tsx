'use client';

import { EXAMPLE_TRANSLATIONS } from '@/lib/constants';
import type { ExampleTranslation } from '@/lib/types';

interface ExampleGalleryProps {
  onTryExample: (example: ExampleTranslation, direction: 'to-linkedin' | 'to-real') => void;
}

export default function ExampleGallery({ onTryExample }: ExampleGalleryProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-sm font-semibold text-text-primary">Example Translations</h3>
      <div className="space-y-3">
        {EXAMPLE_TRANSLATIONS.slice(0, 5).map((example, index) => (
          <div
            key={index}
            className="flex flex-col gap-2 rounded-lg bg-linkedin-bg p-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0 flex-1 text-sm">
              <span className="font-medium text-accent-green">&quot;{example.real}&quot;</span>
              <span className="mx-2 text-text-secondary">→</span>
              <span className="text-linkedin-blue">&quot;{example.linkedin}&quot;</span>
            </div>
            <button
              onClick={() => onTryExample(example, 'to-linkedin')}
              className="shrink-0 rounded-full bg-linkedin-blue px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-linkedin-dark"
            >
              Try this
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

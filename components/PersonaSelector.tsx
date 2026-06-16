'use client';

import { PERSONAS } from '@/lib/constants';

interface PersonaSelectorProps {
  selected: string | null;
  onSelect: (personaId: string | null) => void;
}

export default function PersonaSelector({ selected, onSelect }: PersonaSelectorProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <h3 className="mb-3 text-sm font-semibold text-text-secondary">
        Persona Mode <span className="font-normal">(optional)</span>
      </h3>
      <div className="flex flex-wrap gap-2">
        {PERSONAS.map((persona) => (
          <button
            key={persona.id}
            onClick={() => onSelect(selected === persona.id ? null : persona.id)}
            title={persona.description}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-all ${
              selected === persona.id
                ? 'border-linkedin-blue bg-linkedin-blue/10 text-linkedin-blue'
                : 'border-gray-200 bg-gray-50 text-text-secondary hover:border-gray-300 hover:bg-gray-100'
            }`}
          >
            <span>{persona.emoji}</span>
            <span className="hidden sm:inline">{persona.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

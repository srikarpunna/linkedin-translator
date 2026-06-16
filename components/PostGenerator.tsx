'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Copy, Check } from 'lucide-react';
import { MUNDANE_PRESETS, LOADING_MESSAGES, ERROR_MESSAGES } from '@/lib/constants';
import { PERSONAS } from '@/lib/constants';
import CringeMeter from './CringeMeter';
import BuzzwordBingo from './BuzzwordBingo';
import PersonaSelector from './PersonaSelector';
import type { TranslationResult } from '@/lib/types';

export default function PostGenerator() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [selectedPersona, setSelectedPersona] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState(LOADING_MESSAGES[0]);
  const [showOutput, setShowOutput] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const resetOutput = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
    setOutput('');
    setResult(null);
    setError(null);
    setShowOutput(false);
  };

  const handlePresetClick = (preset: string) => {
    setInput(preset);
    resetOutput();
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    resetOutput();
  };

  const handleGenerate = async () => {
    if (!input.trim() || loading) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);
    setOutput('');
    setResult(null);
    setShowOutput(true);
    setLoadingMessage(LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)]);

    try {
      const personaName = selectedPersona
        ? PERSONAS.find((p) => p.id === selectedPersona)?.name
        : undefined;

      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: input,
          direction: 'generate-post',
          persona: personaName,
        }),
        signal: controller.signal,
      });

      if (controller.signal.aborted) return;

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || ERROR_MESSAGES[Math.floor(Math.random() * ERROR_MESSAGES.length)]);
        return;
      }

      setOutput(data.post || '');
      setResult(data);
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      setError(ERROR_MESSAGES[Math.floor(Math.random() * ERROR_MESSAGES.length)]);
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-2 text-lg font-bold text-text-primary">LinkedIn Post Generator</h2>
        <p className="mb-1 text-sm text-text-secondary">
          Turn mundane life events into inspirational LinkedIn posts
        </p>
        <p className="mb-4 text-xs text-text-secondary/70">
          1. Pick or type an event → 2. Optionally pick a persona → 3. Click Generate Post
        </p>

        <div className="mb-4 flex flex-wrap gap-2">
          {MUNDANE_PRESETS.map((preset) => (
            <button
              key={preset}
              onClick={() => handlePresetClick(preset)}
              className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                input === preset
                  ? 'border-linkedin-blue bg-linkedin-blue/10 text-linkedin-blue'
                  : 'border-gray-200 bg-gray-50 text-text-secondary hover:border-linkedin-blue hover:bg-linkedin-blue/5 hover:text-linkedin-blue'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>

        <textarea
          value={input}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder="Describe a mundane event... e.g. 'I made coffee this morning'"
          className="mb-4 w-full resize-none rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-linkedin-blue focus:outline-none focus:ring-2 focus:ring-linkedin-blue/20"
          rows={3}
        />

        <PersonaSelector selected={selectedPersona} onSelect={setSelectedPersona} />

        <motion.button
          onClick={handleGenerate}
          disabled={!input.trim() || loading}
          animate={loading ? { rotate: [0, -2, 2, -2, 0] } : {}}
          transition={loading ? { repeat: Infinity, duration: 0.5 } : {}}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-linkedin-blue px-6 py-3 font-semibold text-white transition-colors hover:bg-linkedin-dark disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          <Sparkles className="h-4 w-4" />
          {loading ? 'Generating...' : 'Generate Post'}
        </motion.button>
      </div>

      {(showOutput && (output || loading || error)) && (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          {loading && (
            <div className="space-y-3">
              <p className="text-sm text-text-secondary">{loadingMessage}</p>
              <div className="animate-pulse space-y-3">
                <div className="h-4 w-3/4 rounded bg-gray-200" />
                <div className="h-4 w-full rounded bg-gray-200" />
                <div className="h-4 w-5/6 rounded bg-gray-200" />
                <div className="h-4 w-2/3 rounded bg-gray-200" />
              </div>
            </div>
          )}

          {error && (
            <p className="text-sm text-error">{error}</p>
          )}

          {output && !loading && (
            <>
              <div className="mb-4 whitespace-pre-wrap text-sm leading-relaxed text-text-primary">
                {output}
              </div>
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-gray-50"
              >
                {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied!' : 'Copy Post'}
              </button>
            </>
          )}
        </div>
      )}

      {result && !loading && (
        <div className="grid gap-4 sm:grid-cols-2">
          <CringeMeter score={result.cringeScore} label={result.cringeLabel} />
          <BuzzwordBingo buzzwords={result.buzzwordsFound} />
        </div>
      )}
    </div>
  );
}

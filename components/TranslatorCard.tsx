'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeftRight, Copy, Check, Languages } from 'lucide-react';
import {
  LOADING_MESSAGES,
  ERROR_MESSAGES,
  MAX_INPUT_LENGTH,
  DEBOUNCE_MS,
} from '@/lib/constants';
import { PERSONAS } from '@/lib/constants';
import CringeMeter from './CringeMeter';
import BuzzwordBingo from './BuzzwordBingo';
import PersonaSelector from './PersonaSelector';
import ShareCard from './ShareCard';
import ExampleGallery from './ExampleGallery';
import type { TranslationResult, ExampleTranslation } from '@/lib/types';

type Direction = 'to-linkedin' | 'to-real';

export default function TranslatorCard() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [direction, setDirection] = useState<Direction>('to-linkedin');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [selectedPersona, setSelectedPersona] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState(LOADING_MESSAGES[0]);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  const translate = useCallback(async (text: string, dir: Direction) => {
    if (!text.trim()) return;

    setLoading(true);
    setError(null);
    setLoadingMessage(LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)]);

    try {
      const personaName =
        dir === 'to-linkedin' && selectedPersona
          ? PERSONAS.find((p) => p.id === selectedPersona)?.name
          : undefined;

      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          direction: dir,
          persona: personaName,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || ERROR_MESSAGES[Math.floor(Math.random() * ERROR_MESSAGES.length)]);
        return;
      }

      setOutput(data.translation || '');
      setResult(data);
    } catch {
      setError(ERROR_MESSAGES[Math.floor(Math.random() * ERROR_MESSAGES.length)]);
    } finally {
      setLoading(false);
    }
  }, [selectedPersona]);

  const handleTranslate = () => translate(input, direction);

  const handleSwap = () => {
    const newDirection = direction === 'to-linkedin' ? 'to-real' : 'to-linkedin';
    setDirection(newDirection);
      if (output) {
        setInput(output);
        setOutput('');
        setResult(null);
        setTimeout(() => translate(output, newDirection), 100);
      }
  };

  const handleTryExample = useCallback((example: ExampleTranslation, dir: Direction) => {
    setDirection(dir);
    const text = dir === 'to-linkedin' ? example.real : example.linkedin;
    setInput(text);
    setOutput('');
    setResult(null);
    translate(text, dir);
  }, [translate]);

  useEffect(() => {
    if (!input.trim()) return;

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      translate(input, direction);
    }, DEBOUNCE_MS);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [input, direction, translate]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const realityText = direction === 'to-linkedin' ? input : output;
  const linkedinText = direction === 'to-linkedin' ? output : input;

  return (
    <div className="space-y-6">
      {/* Direction Toggle */}
      <div className="flex justify-center">
        <button
          onClick={handleSwap}
          className="flex items-center gap-3 rounded-full border border-gray-200 bg-white px-6 py-2.5 shadow-sm transition-all hover:shadow-md"
        >
          <span className={`text-sm font-medium ${direction === 'to-linkedin' ? 'text-accent-green' : 'text-text-secondary'}`}>
            Real English
          </span>
          <motion.div
            animate={{ rotate: direction === 'to-real' ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ArrowLeftRight className="h-5 w-5 text-linkedin-blue" />
          </motion.div>
          <span className={`text-sm font-medium ${direction === 'to-real' ? 'text-linkedin-blue' : 'text-text-secondary'}`}>
            LinkedIn Speak
          </span>
        </button>
      </div>

      {/* Two Panels */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Input Panel */}
        <div className="flex flex-col rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className={`rounded-t-xl px-4 py-2 text-xs font-semibold uppercase tracking-wide ${
            direction === 'to-linkedin' ? 'bg-accent-green/10 text-accent-green' : 'bg-linkedin-blue/10 text-linkedin-blue'
          }`}>
            {direction === 'to-linkedin' ? 'Real English' : 'LinkedIn Speak'}
          </div>
          <textarea
            value={input}
            onChange={(e) => {
              if (e.target.value.length <= MAX_INPUT_LENGTH) {
                setInput(e.target.value);
              }
            }}
            placeholder={
              direction === 'to-linkedin'
                ? 'Type something honest... e.g. "I got fired"'
                : 'Paste LinkedIn corporate speak...'
            }
            className="min-h-[200px] flex-1 resize-none p-4 text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none lg:min-h-[280px]"
          />
          <div className="flex items-center justify-between border-t border-gray-100 px-4 py-2">
            <span className={`text-xs ${input.length > MAX_INPUT_LENGTH * 0.9 ? 'text-error' : 'text-text-secondary'}`}>
              {input.length}/{MAX_INPUT_LENGTH}
            </span>
          </div>
        </div>

        {/* Output Panel */}
        <div className="flex flex-col rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className={`rounded-t-xl px-4 py-2 text-xs font-semibold uppercase tracking-wide ${
            direction === 'to-linkedin' ? 'bg-linkedin-blue/10 text-linkedin-blue' : 'bg-accent-green/10 text-accent-green'
          }`}>
            {direction === 'to-linkedin' ? 'LinkedIn Speak' : 'Real English'}
          </div>

          <div className="relative min-h-[200px] flex-1 p-4 lg:min-h-[280px]">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-3"
                >
                  <p className="text-sm text-text-secondary">{loadingMessage}</p>
                  <div className="animate-pulse space-y-2">
                    <div className="h-4 w-full rounded bg-gray-200" />
                    <div className="h-4 w-5/6 rounded bg-gray-200" />
                    <div className="h-4 w-4/6 rounded bg-gray-200" />
                    <div className="h-4 w-3/4 rounded bg-gray-200" />
                  </div>
                </motion.div>
              ) : error ? (
                <motion.p
                  key="error"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-error"
                >
                  {error}
                </motion.p>
              ) : output ? (
                <motion.div
                  key="output"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="whitespace-pre-wrap text-sm leading-relaxed text-text-primary"
                >
                  {output}
                </motion.div>
              ) : (
                <p key="empty" className="text-sm text-text-secondary/50">
                  Translation will appear here...
                </p>
              )}
            </AnimatePresence>
          </div>

          {output && !loading && (
            <div className="flex flex-wrap gap-2 border-t border-gray-100 p-3">
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-gray-50"
              >
                {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
              {realityText && linkedinText && (
                <ShareCard realityText={realityText} linkedinText={linkedinText} />
              )}
            </div>
          )}
        </div>
      </div>

      {/* Translate Button (mobile sticky + manual trigger) */}
      <div className="flex justify-center">
        <motion.button
          onClick={handleTranslate}
          disabled={!input.trim() || loading}
          animate={loading ? { rotate: [0, -1, 1, -1, 0] } : {}}
          transition={loading ? { repeat: Infinity, duration: 0.4 } : {}}
          className="flex items-center gap-2 rounded-lg bg-linkedin-blue px-8 py-3 font-semibold text-white shadow-md transition-colors hover:bg-linkedin-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Languages className="h-5 w-5" />
          {loading ? 'Translating...' : 'Translate'}
        </motion.button>
      </div>

      {/* Persona Selector */}
      {direction === 'to-linkedin' && (
        <PersonaSelector selected={selectedPersona} onSelect={setSelectedPersona} />
      )}

      {/* Cringe Score & Buzzwords */}
      {result && !loading && (
        <div className="grid gap-4 sm:grid-cols-2">
          <CringeMeter score={result.cringeScore} label={result.cringeLabel} />
          <BuzzwordBingo buzzwords={result.buzzwordsFound} />
        </div>
      )}

      {/* Example Gallery */}
      <ExampleGallery onTryExample={handleTryExample} />
    </div>
  );
}

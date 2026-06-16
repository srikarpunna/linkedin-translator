'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import TranslatorCard from '@/components/TranslatorCard';
import PostGenerator from '@/components/PostGenerator';
import Footer from '@/components/Footer';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'translator' | 'generator'>('translator');

  return (
    <div className="min-h-screen bg-linkedin-bg">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="mx-auto max-w-6xl px-4 py-8">
        {activeTab === 'translator' ? <TranslatorCard /> : <PostGenerator />}
      </main>

      <Footer />
    </div>
  );
}

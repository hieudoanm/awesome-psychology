'use client';

import Link from 'next/link';
import { NextPage } from 'next';
import { Recall } from '@/games/health/psychology/cognitive/memory/recall';

const RecallPage: NextPage = () => (
  <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 p-4 md:p-6">
    <Link
      href="/games/psychology/cognitive/memory"
      className="text-primary text-sm hover:underline">
      ← Back to Memory
    </Link>
    <h1 className="text-primary text-2xl font-bold tracking-tight">Recall</h1>
    <p className="text-base-content/60 -mt-2 text-sm">
      Digit flash memorisation — a serial position curve you can watch grow.
    </p>
    <Recall />
  </div>
);

export default RecallPage;

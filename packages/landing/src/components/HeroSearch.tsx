'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { FC, FormEvent } from 'react';
import { PiMagnifyingGlass } from 'react-icons/pi';

const HeroSearch: FC = () => {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const q = query.trim();
    router.push(
      q === '' ? '/#directory' : `/?q=${encodeURIComponent(q)}#directory`
    );
  };

  return (
    <form onSubmit={submit} className="mx-auto w-full max-w-xl">
      <label className="input border-base-300 bg-base-100 flex w-full items-center gap-3 border px-4 py-3 shadow-sm">
        <PiMagnifyingGlass className="text-base-content/40 h-5 w-5 shrink-0" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search notes, scales, games and practices…"
          aria-label="Search the psychology directory"
          className="grow text-base"
        />
        <kbd className="kbd kbd-sm hidden sm:inline-flex">↵</kbd>
      </label>
    </form>
  );
};

HeroSearch.displayName = 'HeroSearch';

export default HeroSearch;

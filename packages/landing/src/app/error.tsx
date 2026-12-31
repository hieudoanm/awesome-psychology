'use client';

import type { FC } from 'react';

const Error: FC<{
  error: Error & { digest?: string };
  reset: () => void;
}> = ({ error, reset }) => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="text-base-content/70 max-w-md text-center text-sm dark:text-gray-400">
        {error.message}
      </p>
      <button onClick={reset} className="btn btn-primary btn-sm">
        Try again
      </button>
    </div>
  );
};

export default Error;

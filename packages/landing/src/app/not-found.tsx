import type { Metadata } from 'next';
import Link from 'next/link';
import type { FC } from 'react';

export const metadata: Metadata = {
  title: 'Page not found',
};

const NotFound: FC = () => (
  <main className="flex flex-1 items-center justify-center px-5 py-24">
    <div className="text-center">
      <p className="text-primary text-sm font-bold tracking-widest uppercase">
        404
      </p>
      <h1 className="text-base-content mt-2 text-3xl font-bold">
        This page doesn’t exist.
      </h1>
      <p className="text-base-content/60 mt-3">
        The link may be outdated — head back to the directory.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        Back to Awesome Psychology
      </Link>
    </div>
  </main>
);

export default NotFound;

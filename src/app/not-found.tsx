import Link from 'next/link';

const NotFound = () => (
  <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-8 text-center">
    <h1 className="text-primary text-3xl font-bold">Page not found</h1>
    <p className="text-base-content/60 text-sm">
      The psychology page you requested does not exist.
    </p>
    <Link href="/" className="btn btn-primary btn-sm">
      Back to Psychology
    </Link>
  </main>
);

export default NotFound;

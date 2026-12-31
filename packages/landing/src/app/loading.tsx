import type { FC } from 'react';

const Loading: FC = () => {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="border-t-primary border-base-300 h-8 w-8 animate-spin rounded-full border-4" />
    </div>
  );
};

export default Loading;

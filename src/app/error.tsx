'use client';

import { ErrorTemplate } from '@/components/templates/ErrorTemplate';

const Error = ({ reset }: { error: Error; reset: () => void }) => (
  <ErrorTemplate
    code="500"
    description="Something went wrong while loading this psychology page."
    action={
      <button type="button" className="btn btn-primary btn-sm" onClick={reset}>
        Try again
      </button>
    }
  />
);

export default Error;

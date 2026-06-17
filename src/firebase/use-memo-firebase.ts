
'use client';

import { useMemo } from 'react';

/**
 * A utility hook to stabilize Firebase references and queries.
 * Only re-calculates when the dependency array changes.
 */
export function useMemoFirebase<T>(factory: () => T, deps: React.DependencyList): T {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(factory, deps);
}

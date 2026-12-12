import React, { useCallback, useState } from 'react';

/**
 * Bench parameters that belong to the current chapter + example.
 * They are reset while rendering (not in an effect) when the chapter or example changes,
 * so fast step navigation never cascades state updates.
 */
export function useChapterParams<P>(build: (chapterId: number, exampleId?: string) => P, chapterId: number, exampleId?: string) {
  const key = `${chapterId}|${exampleId ?? ''}`;
  const [state, setState] = useState<{ key: string; params: P }>(() => ({ key, params: build(chapterId, exampleId) }));
  if (state.key !== key) setState({ key, params: build(chapterId, exampleId) });
  const params = state.key === key ? state.params : build(chapterId, exampleId);

  const setParams: React.Dispatch<React.SetStateAction<P>> = useCallback(
    (u) => setState((s) => ({ key: s.key, params: typeof u === 'function' ? (u as (p: P) => P)(s.params) : u })),
    []
  );
  const reset = useCallback(() => setState({ key, params: build(chapterId, exampleId) }), [key, build, chapterId, exampleId]);

  return [params, setParams, reset] as const;
}

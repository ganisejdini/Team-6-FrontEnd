import { useCallback, useEffect, useState } from 'react';

/**
 * Runs an async API call and keeps its data, loading and error state.
 * @param {Function} fn async function that returns data
 * @param {Array} deps dependencies; the call re-runs when they change
 * @returns {{data: *, loading: boolean, error: string|null, reload: Function, setData: Function}}
 */
export default function useApi(fn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useCallback(fn, deps);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await run());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [run]);

  useEffect(() => { reload(); }, [reload]);

  return { data, loading, error, reload, setData };
}

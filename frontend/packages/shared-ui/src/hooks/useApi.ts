import { useCallback, useEffect, useRef, useState } from 'react';
import { useUIStore } from '../store/ui';

export interface UseRequestOptions<TData, TParams extends unknown[] = []> {
  manual?: boolean;
  defaultLoading?: boolean;
  showGlobalLoading?: boolean;
  loadingText?: string;
  onSuccess?: (data: TData, params: TParams) => void;
  onError?: (error: Error, params: TParams) => void;
  onFinally?: (params: TParams) => void;
  initialData?: TData;
  refreshDeps?: unknown[];
  ready?: boolean;
  pollingInterval?: number;
}

export interface UseRequestReturn<TData, TParams extends unknown[] = []> {
  data: TData | undefined;
  loading: boolean;
  error: Error | null;
  params: TParams | [];
  run: (...params: TParams) => Promise<TData | undefined>;
  runAsync: (...params: TParams) => Promise<TData>;
  refresh: () => Promise<TData | undefined>;
  cancel: () => void;
  mutate: (data: TData | ((prev: TData | undefined) => TData)) => void;
}

export function useRequest<TData, TParams extends unknown[] = []>(
  service: (...args: TParams) => Promise<{ data: TData }> | Promise<TData>,
  options: UseRequestOptions<TData, TParams> = {}
): UseRequestReturn<TData, TParams> {
  const {
    manual = false,
    defaultLoading = false,
    showGlobalLoading = false,
    loadingText,
    onSuccess,
    onError,
    onFinally,
    initialData,
    refreshDeps = [],
    ready = true,
    pollingInterval,
  } = options;

  const [data, setData] = useState<TData | undefined>(initialData);
  const [loading, setLoading] = useState<boolean>(defaultLoading);
  const [error, setError] = useState<Error | null>(null);
  const [params, setParams] = useState<TParams | []>([]);

  const count = useRef(0);
  const pollingTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const showLoading = useUIStore((state) => state.showLoading);
  const hideLoading = useUIStore((state) => state.hideLoading);

  const setLoadingState = useCallback(
    (isLoading: boolean) => {
      setLoading(isLoading);
      if (showGlobalLoading) {
        if (isLoading) {
          showLoading(loadingText);
        } else {
          hideLoading();
        }
      }
    },
    [showGlobalLoading, loadingText, showLoading, hideLoading]
  );

  const runAsync = useCallback(
    async (...args: TParams): Promise<TData> => {
      count.current += 1;
      const currentCount = count.current;

      setParams(args);
      setError(null);
      setLoadingState(true);

      try {
        const result = await service(...args);
        const resolvedData =
          result && typeof result === 'object' && 'data' in result
            ? (result as { data: TData }).data
            : (result as TData);

        if (currentCount === count.current) {
          setData(resolvedData);
          onSuccess?.(resolvedData, args);
        }
        return resolvedData;
      } catch (err) {
        const errInstance = err instanceof Error ? err : new Error(String(err));
        if (currentCount === count.current) {
          setError(errInstance);
          onError?.(errInstance, args);
        }
        throw errInstance;
      } finally {
        if (currentCount === count.current) {
          setLoadingState(false);
          onFinally?.(args);
        }
      }
    },
    [service, onSuccess, onError, onFinally, setLoadingState]
  );

  const run = useCallback(
    async (...args: TParams): Promise<TData | undefined> => {
      try {
        return await runAsync(...args);
      } catch {
        return undefined;
      }
    },
    [runAsync]
  );

  const cancel = useCallback(() => {
    count.current += 1;
    setLoadingState(false);
    if (pollingTimer.current) {
      clearInterval(pollingTimer.current);
      pollingTimer.current = null;
    }
  }, [setLoadingState]);

  const refresh = useCallback(async (): Promise<TData | undefined> => {
    if (params.length > 0) {
      return run(...(params as TParams));
    }
    return undefined;
  }, [params, run]);

  const mutate = useCallback(
    (updater: TData | ((prev: TData | undefined) => TData)) => {
      setData((prev) =>
        typeof updater === 'function'
          ? (updater as (p: TData | undefined) => TData)(prev)
          : updater
      );
    },
    []
  );

  useEffect(() => {
    if (!manual && ready) {
      run(...([] as unknown as TParams));
    }
    return () => {
      cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (refreshDeps.length > 0 && !manual && ready) {
      run(...(params as TParams));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, refreshDeps);

  useEffect(() => {
    if (pollingInterval && pollingInterval > 0 && !pollingTimer.current) {
      pollingTimer.current = setInterval(() => {
        if (!loading && ready) {
          run(...(params as TParams));
        }
      }, pollingInterval);
    }
    return () => {
      if (pollingTimer.current) {
        clearInterval(pollingTimer.current);
        pollingTimer.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pollingInterval]);

  return {
    data,
    loading,
    error,
    params,
    run,
    runAsync,
    refresh,
    cancel,
    mutate,
  };
}

export default useRequest;

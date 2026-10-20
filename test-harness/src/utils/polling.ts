export interface PollingOptions {
  timeoutMs?: number;
  intervalMs?: number;
  description?: string;
}

/**
 * Polls an asynchronous predicate function until it returns a truthy value or throws no error.
 * Eliminates flaky sleep() calls in event-driven asynchronous tests.
 */
export async function waitFor<T>(
  predicate: () => Promise<T | null | undefined | false>,
  options: PollingOptions = {}
): Promise<T> {
  const timeoutMs = options.timeoutMs ?? 10000;
  const intervalMs = options.intervalMs ?? 100;
  const description = options.description ?? "condition to be met";
  const startTime = Date.now();

  let lastError: any = null;

  while (Date.now() - startTime < timeoutMs) {
    try {
      const result = await predicate();
      if (result) {
        return result;
      }
    } catch (err) {
      lastError = err;
    }
    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }

  const elapsed = Date.now() - startTime;
  const errorMsg = lastError ? ` (Last error: ${lastError.message || lastError})` : "";
  throw new Error(`Timed out after ${elapsed}ms waiting for ${description}${errorMsg}`);
}

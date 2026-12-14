// Keeps one website's browser failure from ending the whole nightly run.
//
// Playwright can assert inside its own message handler (seen 2026-12-14 opening theblackgoose.ca:
// _CRSession._onMessage -> "Assertion error"). That runs in a setImmediate callback, so no try/catch
// around page.goto can see it and Node exits. Only a process-level handler can catch it.

const pending = new Set<(err: Error) => void>();

// Judged by where the error was thrown, not by whether a fetch is waiting: stray browser messages
// can also arrive while a browser is closing. Only the first stack frame counts, so an error thrown
// by our own code is never swallowed just because Playwright called it.
export function isPlaywrightInternalError(err: unknown): boolean {
  if (!(err instanceof Error)) return false;
  const thrownAt = err.stack?.split("\n").find((line) => /^\s+at /.test(line));
  return /[\\/]node_modules[\\/]playwright-core[\\/]/.test(thrownAt ?? "");
}

function onUncaughtException(err: Error): void {
  if (!isPlaywrightInternalError(err)) {
    // Anything else still ends the run, as it did before this guard existed.
    console.error("Uncaught exception:", err);
    process.exit(1);
  }
  console.error("Playwright internal error, abandoning the current browser fetch:", err);
  for (const fail of pending) fail(new Error(`browser crashed: ${err.message}`));
}

export function installBrowserCrashGuard(): void {
  if (!process.listeners("uncaughtException").includes(onUncaughtException)) {
    process.on("uncaughtException", onUncaughtException);
  }
}

// Settles with the task, or rejects if Playwright breaks underneath it or it never settles at all
// (a browser that has just asserted may not answer again).
export async function guardBrowserTask<T>(task: Promise<T>, timeoutMs: number): Promise<T> {
  let fail!: (err: Error) => void;
  const failed = new Promise<never>((_, reject) => {
    fail = reject;
  });
  const timer = setTimeout(() => fail(new Error(`browser task timed out after ${timeoutMs}ms`)), timeoutMs);
  pending.add(fail);
  try {
    return await Promise.race([task, failed]);
  } finally {
    clearTimeout(timer);
    pending.delete(fail);
  }
}

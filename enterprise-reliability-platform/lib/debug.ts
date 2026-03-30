type LogLevel = "info" | "warn" | "error" | "debug";

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: Record<string, unknown>;
}

// Only logs in development, stays silent in production
const isDev = process.env.NODE_ENV === "development";

export const logger = {
  info: (message: string, context?: Record<string, unknown>) => {
    const entry: LogEntry = {
      level: "info",
      message,
      timestamp: new Date().toISOString(),
      context,
    };
    if (isDev)
      console.log(`[INFO] ${entry.timestamp}:`, message, context || "");
    return entry;
  },

  warn: (message: string, context?: Record<string, unknown>) => {
    const entry: LogEntry = {
      level: "warn",
      message,
      timestamp: new Date().toISOString(),
      context,
    };
    if (isDev)
      console.warn(`[WARN] ${entry.timestamp}:`, message, context || "");
    return entry;
  },

  error: (message: string, context?: Record<string, unknown>) => {
    const entry: LogEntry = {
      level: "error",
      message,
      timestamp: new Date().toISOString(),
      context,
    };
    // Always log errors, even in production
    console.error(`[ERROR] ${entry.timestamp}:`, message, context || "");
    return entry;
  },

  debug: (message: string, context?: Record<string, unknown>) => {
    const entry: LogEntry = {
      level: "debug",
      message,
      timestamp: new Date().toISOString(),
      context,
    };
    if (isDev)
      console.debug(`[DEBUG] ${entry.timestamp}:`, message, context || "");
    return entry;
  },
};

// Measures how long an operation takes
export async function measurePerformance<T>(
  operationName: string,
  operation: () => Promise<T>,
): Promise<T> {
  const start = performance.now();
  try {
    const result = await operation();
    const duration = performance.now() - start;
    if (isDev)
      console.log(`[PERF] ${operationName} took ${duration.toFixed(2)}ms`);
    if (duration > 3000) {
      logger.warn(`Slow operation detected: ${operationName}`, { duration });
    }
    return result;
  } catch (error) {
    const duration = performance.now() - start;
    logger.error(`Operation failed: ${operationName}`, { duration, error });
    throw error;
  }
}

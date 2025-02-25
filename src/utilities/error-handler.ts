/**
 * @fileoverview Error handling utility for TRPC and MongoDB operations.
 * Provides centralized error handling, logging, and retry mechanisms.
 */

import { TRPCError } from '@trpc/server';
import { MongoServerError, MongoError, MongoNetworkError } from 'mongodb';
import { ZodError } from 'zod';

/**
 * A utility class for handling various types of errors in a TRPC-MongoDB application.
 * Provides error transformation, logging, and retry mechanisms.
 */
export class ErrorHandler {
  /**
   * Configuration options for error handling behavior
   * @private
   */
  private static readonly CONFIG = {
    /** Whether to log errors to console */
    shouldLogErrors: true,
    /** Maximum number of stack trace lines to include in logs */
    maxStackTraceLines: 10,
    /** Set of error codes that are considered retryable */
    retryableErrors: new Set(['ECONNRESET', 'ECONNREFUSED', 'ETIMEDOUT', 'EPIPE']),
  };

  /**
   * Mapping of MongoDB error codes to TRPC error types and messages
   * @private
   */
  private static readonly MONGO_ERROR_CODES: Record<
    number,
    {
      code: TRPCError['code'];
      message: string;
    }
  > = {
    11000: { code: 'CONFLICT', message: 'Duplicate key error: A record with this value already exists.' },
    11001: { code: 'CONFLICT', message: 'Duplicate key error on index update.' },
    121: { code: 'BAD_REQUEST', message: 'Document validation failed.' },
    7: { code: 'INTERNAL_SERVER_ERROR', message: 'Not primary - database is in recovery mode.' },
    89: { code: 'FORBIDDEN', message: 'Unauthorized operation attempted.' },
    91: { code: 'TIMEOUT', message: 'Operation timeout exceeded.' },
    189: { code: 'BAD_REQUEST', message: 'Invalid modification - document would exceed size limit.' },
    50: { code: 'INTERNAL_SERVER_ERROR', message: 'Database execution error.' },
  };

  /**
   * Logs error information with metadata and stack trace
   * @private
   * @param error - The error to log
   * @param context - Additional context information for the error
   */
  private static logError(error: unknown, context: Record<string, unknown> = {}): void {
    if (!this.CONFIG.shouldLogErrors) return;

    const errorMeta = this.extractErrorMetadata(error);
    const timestamp = new Date().toISOString();

    const logData = {
      timestamp,
      type: errorMeta.type,
      message: error instanceof Error ? error.message : 'Unknown error',
      stack:
        error instanceof Error
          ? error.stack?.split('\n').slice(0, this.CONFIG.maxStackTraceLines).join('\n')
          : undefined,
      context,
      metadata: errorMeta,
    };

    console.error('[ErrorHandler]:', JSON.stringify(logData, null, 2));
  }

  /**
   * Main error handling method that transforms various error types into TRPC errors
   * @param error - The error to handle
   * @param customMessage - Optional custom error message
   * @param context - Additional context information
   * @throws {TRPCError} Transformed error with appropriate error code and message
   */
  public static handleError(
    error: unknown,
    customMessage = 'An unexpected error occurred',
    context: Record<string, unknown> = {}
  ): never {
    this.logError(error, context);

    if (error instanceof TRPCError) {
      throw error;
    }

    if (error instanceof ZodError) {
      throw new TRPCError({
        code: 'BAD_REQUEST',
        message: 'Validation error',
        cause: error.flatten(),
      });
    }

    if (error instanceof MongoNetworkError) {
      throw new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Database connection error',
        cause: error,
      });
    }

    if (this.isMongoError(error)) {
      throw this.createMongoTRPCError(error);
    }

    if (error instanceof Error) {
      throw new TRPCError({
        code: this.mapNodeErrorCode(error),
        message: error.message || customMessage,
        cause: error,
      });
    }

    throw new TRPCError({
      code: 'INTERNAL_SERVER_ERROR',
      message: customMessage,
      cause: error,
    });
  }

  /**
   * Type guard to check if an error is a MongoDB error
   * @private
   * @param error - The error to check
   * @returns True if the error is a MongoDB error
   */
  private static isMongoError(error: unknown): error is MongoServerError {
    return (
      error instanceof MongoServerError ||
      error instanceof MongoError ||
      (typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        'name' in error &&
        ((error as MongoServerError).name === 'MongoServerError' ||
          (error as MongoServerError).name === 'MongoError'))
    );
  }

  /**
   * Creates a TRPC error from a MongoDB error
   * @private
   * @param error - MongoDB error to transform
   * @returns Transformed TRPC error
   */
  private static createMongoTRPCError(error: MongoServerError): TRPCError {
    const errorCode = typeof error.code === 'number' ? error.code : 0;
    const errorInfo = this.MONGO_ERROR_CODES[errorCode] || {
      code: 'INTERNAL_SERVER_ERROR',
      message: `Database error occurred. Code: ${errorCode}`,
    };

    return new TRPCError({
      code: errorInfo.code,
      message: errorInfo.message,
      cause: error,
    });
  }

  /**
   * Maps Node.js error codes to TRPC error codes
   * @private
   * @param error - Node.js error to map
   * @returns Appropriate TRPC error code
   */
  private static mapNodeErrorCode(error: Error): TRPCError['code'] {
    const nodeErrorMap: Record<string, TRPCError['code']> = {
      ENOENT: 'NOT_FOUND',
      EACCES: 'FORBIDDEN',
      ECONNREFUSED: 'INTERNAL_SERVER_ERROR',
      ECONNRESET: 'INTERNAL_SERVER_ERROR',
      ETIMEDOUT: 'TIMEOUT',
      EPIPE: 'INTERNAL_SERVER_ERROR',
      ENOTFOUND: 'NOT_FOUND',
      EINVAL: 'BAD_REQUEST',
      EMFILE: 'INTERNAL_SERVER_ERROR',
      EPERM: 'FORBIDDEN',
    };

    const code = (error as NodeJS.ErrnoException).code;
    return code ? nodeErrorMap[code] || 'INTERNAL_SERVER_ERROR' : 'INTERNAL_SERVER_ERROR';
  }

  /**
   * Wraps an async function with error handling
   * @param fn - Async function to wrap
   * @param context - Additional context information
   * @returns Promise resolving to the function's return type
   * @throws {TRPCError} If the function throws an error
   */
  public static async wrapAsync<T>(fn: () => Promise<T>, context: Record<string, unknown> = {}): Promise<T> {
    try {
      return await fn();
    } catch (error) {
      this.handleError(error, undefined, context);
    }
  }

  /**
   * Executes an async function with retry mechanism for transient errors
   * @param fn - Async function to execute
   * @param options - Retry configuration options
   * @returns Promise resolving to the function's return type
   * @throws {TRPCError} If all retry attempts fail
   */
  public static async withRetry<T>(
    fn: () => Promise<T>,
    options: {
      maxAttempts?: number;
      delayMs?: number;
      backoffFactor?: number;
      context?: Record<string, unknown>;
    } = {}
  ): Promise<T> {
    const { maxAttempts = 3, delayMs = 1000, backoffFactor = 2, context = {} } = options;

    let lastError: unknown;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error;

        const isRetryable = this.isRetryableError(error);
        const isLastAttempt = attempt === maxAttempts;

        if (!isRetryable || isLastAttempt) {
          this.handleError(error, undefined, { ...context, attempt });
        }

        await new Promise(resolve => setTimeout(resolve, delayMs * Math.pow(backoffFactor, attempt - 1)));
      }
    }

    throw lastError;
  }

  /**
   * Determines if an error is retryable
   * @private
   * @param error - The error to check
   * @returns True if the error is retryable
   */
  private static isRetryableError(error: unknown): boolean {
    if (error instanceof MongoNetworkError) return true;
    if (error instanceof Error) {
      const code = (error as NodeJS.ErrnoException).code;
      return code ? this.CONFIG.retryableErrors.has(code) : false;
    }
    return false;
  }

  /**
   * Extracts metadata from an error for logging and analysis
   * @param error - The error to extract metadata from
   * @returns Object containing error type, original error, and additional details
   */
  public static extractErrorMetadata(error: unknown): {
    type: string;
    originalError: unknown;
    details?: Record<string, unknown>;
  } {
    if (error instanceof TRPCError) {
      return {
        type: 'TRPCError',
        originalError: error.cause ?? error,
        details: {
          code: error.code,
          message: error.message,
        },
      };
    }

    if (error instanceof ZodError) {
      return {
        type: 'ZodError',
        originalError: error,
        details: error.flatten(),
      };
    }

    if (error instanceof MongoNetworkError) {
      return {
        type: 'MongoNetworkError',
        originalError: error,
        details: {
          message: error.message,
          isRetryable: true,
        },
      };
    }

    if (this.isMongoError(error)) {
      return {
        type: 'MongoError',
        originalError: error,
        details: {
          code: (error as MongoServerError).code,
          codeName: (error as MongoServerError).codeName,
          keyPattern: (error as MongoServerError).keyPattern,
        },
      };
    }

    if (error instanceof Error) {
      return {
        type: 'NodeError',
        originalError: error,
        details: {
          name: error.name,
          code: (error as NodeJS.ErrnoException).code,
        },
      };
    }

    return { type: 'UnknownError', originalError: error };
  }
}
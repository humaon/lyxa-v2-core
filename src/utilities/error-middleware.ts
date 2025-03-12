import { TRPCError } from '@trpc/server';
import { ErrorHandler } from './error-handler';
import * as util from 'util';

/**
 * Parameters for the tRPC error handler
 * @typedef {Object} ErrorHandlerParams
 * @property {TRPCError|Error|unknown} error - The error object to handle
 * @property {'query'|'mutation'|'subscription'|'unknown'} type - The type of tRPC procedure
 * @property {string|undefined} path - The path of the tRPC procedure
 * @property {Record<string,any>|undefined} ctx - The context of the request
 * @property {any} req - The request object
 * @property {unknown} input - The input parameters for the procedure
 */
interface ErrorHandlerParams {
	error: TRPCError | Error | unknown;
	type: 'query' | 'mutation' | 'subscription' | 'unknown';
	path: string | undefined;
	ctx: Record<string, any> | undefined;
	req: any;
	input: unknown;
}

/**
 * Structure of validation errors from zod validation
 * @typedef {Object} ValidationError
 * @property {string} code - The error code (e.g., 'invalid_type')
 * @property {string} expected - The expected type or value
 * @property {string} received - The received type or value
 * @property {(string|number)[]} path - The path to the field with the error
 * @property {string} message - The error message
 */
interface ValidationError {
	code: string;
	expected: string;
	received: string;
	path: (string | number)[];
	message: string;
}

/**
 * Central error handler for tRPC HTTP server.
 * 
 * This handler provides comprehensive error logging with structured, formatted output in the console.
 * It specializes in handling validation errors from zod schemas, presenting them in a readable format
 * both for console debugging and client response.
 * 
 * Key features:
 * - Beautiful console formatting with box-styled outputs
 * - Special handling for validation errors with field-by-field breakdown
 * - Proper handling of nested error objects and stack traces
 * - Integration with ErrorHandler utility for extracting additional metadata
 * - Client-friendly error message formatting for validation errors
 * 
 * @param {ErrorHandlerParams} params - The error handler parameters
 * @param {TRPCError|Error|unknown} params.error - The error that occurred
 * @param {'query'|'mutation'|'subscription'|'unknown'} params.type - Type of tRPC procedure
 * @param {string|undefined} params.path - Path of the tRPC procedure
 * @param {Record<string,any>|undefined} params.ctx - Request context
 * @param {any} params.req - The request object
 * @param {unknown} params.input - The input parameters
 * 
 * @returns {void}
 */
export function handleTRPCError({ error, type, path, ctx }: ErrorHandlerParams): void {
	const errorContext = {
		procedurePath: path ?? 'unknown',
		procedureType: type,
		requestId: ctx?.requestId ?? 'unknown',
		timestamp: new Date().toISOString(),
	};

	console.error(error);

	// Print a clear error header with context
	console.error('\n\n');
	console.error('╔═══════════════════════════════════════════════════════════════════╗');
	console.error('║                       🔥 TRPC ERROR 🔥                           ║');
	console.error('╚═══════════════════════════════════════════════════════════════════╝');

	// Print context information in a structured format
	console.error('\n📋 Error Context:');
	console.error('┌─────────────────────────────────────────────────────────────────┐');
	console.error(`│ Path:      ${errorContext.procedurePath.padEnd(52)} │`);
	console.error(`│ Type:      ${errorContext.procedureType.padEnd(52)} │`);
	console.error(`│ Request ID: ${errorContext.requestId.padEnd(51)} │`);
	console.error(`│ Timestamp: ${errorContext.timestamp.padEnd(51)} │`);
	console.error('└─────────────────────────────────────────────────────────────────┘');

	if (error instanceof TRPCError) {
		// Print basic error info
		console.error('\n🚨 Error Details:');
		console.error('┌─────────────────────────────────────────────────────────────────┐');
		console.error(`│ Code:    ${error.code.padEnd(54)} │`);
		console.error('└─────────────────────────────────────────────────────────────────┘');

		// Handle validation errors specially
		if (error.code === 'BAD_REQUEST') {
			try {
				if (error.message.trim().startsWith('[') && error.message.includes('"code"')) {
					const validationErrors = JSON.parse(error.message) as ValidationError[];

					console.error('\n📋 Validation Errors:');

					validationErrors.forEach((err, index) => {
						const fieldPath = err.path.join('.');
						console.error(`│ ${(index + 1).toString().padStart(2)}. Field: ${fieldPath.padEnd(52)} │`);
						console.error(`│    Error: ${err.message.padEnd(53)} │`);
						console.error(`│    Expected: ${err.expected?.padEnd(50) || 'N/A'.padEnd(50)} │`);
						console.error(`│    Received: ${err.received?.padEnd(50) || 'N/A'.padEnd(50)} │`);

						// Add a separator between errors, except for the last one
						if (index < validationErrors.length - 1) {
							console.error('│                                                                 │');
						}
					});

					// Format field errors for the client response
					const fieldErrors = validationErrors.map(err => `(${err.path.join('.')}: ${err.message})`);

					error.message = `Validation failed: ${fieldErrors.join(', ')}`;

					// Print the formatted client message
					console.error('\n📤 Client Response Message:');

					// Split the message into multiple lines if it's too long
					const message = error.message;
					const chunkSize = 65;

					for (let i = 0; i < message.length; i += chunkSize) {
						const chunk = message.substring(i, i + chunkSize);
						console.error(`│ ${chunk.padEnd(65)}`);
					}

					return;
				}
			} catch (parseError) {
				console.error('\n⚠️ Error Parsing Validation Error:');
				console.error(
					`│ ${parseError instanceof Error ? parseError.message.padEnd(65) : String(parseError).padEnd(65)}`
				);
			}
		}

		// Print the error message
		console.error('\n📝 Error Message:');

		// Split the message into multiple lines if it's too long
		const message = error.message;
		const chunkSize = 65;

		for (let i = 0; i < message.length; i += chunkSize) {
			const chunk = message.substring(i, i + chunkSize);
			console.error(`│ ${chunk.padEnd(65)}`);
		}

		// Print the error cause if available
		if (error.cause) {
			console.error('\n🔍 Error Cause:');

			// Use util.inspect to format the cause object nicely
			const causeString = util.inspect(error.cause, { depth: 4, colors: true });
			const causeLines = causeString.split('\n');

			causeLines.forEach(line => {
				// Remove ANSI color codes for padding calculation
				const plainLine = line.replace(/\x1b\[\d+m/g, '');
				console.error(`│ ${line.padEnd(65 - (line.length - plainLine.length))}`);
			});
		}

		// Print stack trace if available
		if (error.stack) {
			console.error('\n📚 Stack Trace:');

			const stackLines = error.stack.split('\n');
			stackLines.forEach(line => {
				// Truncate or split long lines
				if (line.length > 65) {
					for (let i = 0; i < line.length; i += 65) {
						const chunk = line.substring(i, i + 65);
						console.error(`│ ${chunk.padEnd(65)}`);
					}
				} else {
					console.error(`│ ${line.padEnd(65)}`);
				}
			});
		}
	} else if (error instanceof Error) {
		// Handle standard errors
		console.error('\n🚨 Standard Error:');
		console.error('┌─────────────────────────────────────────────────────────────────┐');
		console.error(`│ Name:    ${error.name.padEnd(54)} │`);
		console.error(`│ Message: ${error.message.padEnd(54)} │`);
		console.error('└─────────────────────────────────────────────────────────────────┘');

		// Print stack trace if available
		if (error.stack) {
			console.error('\n📚 Stack Trace:');

			const stackLines = error.stack.split('\n');
			stackLines.forEach(line => {
				// Truncate or split long lines
				if (line.length > 65) {
					for (let i = 0; i < line.length; i += 65) {
						const chunk = line.substring(i, i + 65);
						console.error(`│ ${chunk.padEnd(65)} │`);
					}
				} else {
					console.error(`│ ${line.padEnd(65)} │`);
				}
			});
		}
	} else {
		// Handle unknown errors
		console.error('\n❓ Unknown Error:');

		const errorString = util.inspect(error, { depth: 4, colors: true });
		const errorLines = errorString.split('\n');

		errorLines.forEach(line => {
			// Remove ANSI color codes for padding calculation
			const plainLine = line.replace(/\x1b\[\d+m/g, '');
			console.error(`│ ${line.padEnd(65 - (line.length - plainLine.length))}`);
		});
	}

	// Use ErrorHandler's methods for additional metadata
	try {
		const errorMeta = ErrorHandler.extractErrorMetadata(error);

		if (errorMeta && Object.keys(errorMeta).length > 0) {
			console.error('\n🔬 Additional Error Metadata:');

			const metaString = util.inspect(errorMeta, { depth: 4, colors: true });
			const metaLines = metaString.split('\n');

			metaLines.forEach(line => {
				// Remove ANSI color codes for padding calculation
				const plainLine = line.replace(/\x1b\[\d+m/g, '');
				console.error(`│ ${line.padEnd(65 - (line.length - plainLine.length))}`);
			});
		}
	} catch (handlingError) {
		console.error('\n⚠️ Error While Extracting Metadata:');
		console.error(
			`│ ${
				handlingError instanceof Error ? handlingError.message.padEnd(65) : String(handlingError).padEnd(65)
			}`
		);
	}

	console.error('\n\n');
}
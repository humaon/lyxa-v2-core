import type { IncomingMessage, ServerResponse } from 'http';

/**
 * Interface for CORS middleware options
 */
interface CorsOptions {
  origin?: string | string[];
  methods?: string[];
  allowedHeaders?: string[];
  exposedHeaders?: string[];
  credentials?: boolean;
  maxAge?: number;
  preflightContinue?: boolean;
}

/**
 * Creates a configurable CORS middleware for tRPC applications
 * 
 * @param options Configuration options for CORS
 * @returns A middleware function for handling CORS
 */
export function corsMiddleware(options: CorsOptions = {}) {
  // Default configuration with sensible values
  const config: Required<CorsOptions> = {
    origin: options.origin || '*',
    methods: options.methods || ['GET, POST, OPTIONS'],
    allowedHeaders: options.allowedHeaders || ['Content-Type', 'Authorization', 'X-Requested-With'],
    exposedHeaders: options.exposedHeaders || ['Content-Range', 'X-Content-Range'],
    credentials: options.credentials || false,
    maxAge: options.maxAge || 86400, // 24 hours
    preflightContinue: options.preflightContinue || false
  };

  // Convert arrays to comma-separated strings for header values
  const methodsString = Array.isArray(config.methods) ? config.methods.join(', ') : config.methods;
  const allowedHeadersString = Array.isArray(config.allowedHeaders) ? config.allowedHeaders.join(', ') : config.allowedHeaders;
  const exposedHeadersString = Array.isArray(config.exposedHeaders) ? config.exposedHeaders.join(', ') : config.exposedHeaders;

  // Return the middleware function
  return (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    try {
      // Always set the CORS headers
      res.setHeader('Access-Control-Allow-Origin', config.origin);
      
      // Only set other headers if origin is not blocking the request
      if (config.origin !== 'none') {
        res.setHeader('Access-Control-Allow-Methods', methodsString);
        res.setHeader('Access-Control-Allow-Headers', allowedHeadersString);
        
        if (exposedHeadersString) {
          res.setHeader('Access-Control-Expose-Headers', exposedHeadersString);
        }
        
        if (config.credentials) {
          res.setHeader('Access-Control-Allow-Credentials', 'true');
        }
        
        if (config.maxAge) {
          res.setHeader('Access-Control-Max-Age', config.maxAge.toString());
        }
      }

      // Handle OPTIONS preflight requests
      if (req.method === 'OPTIONS') {
        res.writeHead(204); // 204 No Content is more appropriate for preflight
        res.end();
        return;
      }

      // Move to the next middleware
      next();
    } catch (error) {
      // Handle any errors that might occur
      console.error('CORS middleware error:', error);
      // Call next without the error as it expects no arguments
      next();
    }
  };
}
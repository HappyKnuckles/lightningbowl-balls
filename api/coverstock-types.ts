// GET /api/coverstock-types — the coverstock types in the catalog.
import { findCoverstockTypes } from '../lib/catalog.js';
import { withCors } from '../lib/cors.js';
import type { ApiRequest, ApiResponse } from '../lib/http.js';
import { sendJson, withErrorHandling } from '../lib/respond.js';

async function handler(_req: ApiRequest, res: ApiResponse) {
  sendJson(res, await findCoverstockTypes(), { maxAge: 3600, staleWhileRevalidate: 86400 });
}

export default withCors(withErrorHandling(handler));

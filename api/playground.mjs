import { handlePlaygroundRequest } from "../src/playground-api.mjs";

/**
 * Vercel Serverless Function: POST/GET /api/playground
 * Proxies paid playground traffic to APIMart. The API key never leaves the server.
 */
export default {
  fetch(request) {
    return handlePlaygroundRequest(request);
  },
};

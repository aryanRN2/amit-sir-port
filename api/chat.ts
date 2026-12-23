import { handleChatRequest } from './_chatHandler';

declare const process: {
  env: Record<string, string | undefined>;
};

export const config = {
  runtime: 'edge',
};

export default async function handler(request: Request): Promise<Response> {
  return handleChatRequest(request, {
    apiKey: process.env.NVIDIA_API_KEY,
    model: process.env.NVIDIA_MODEL,
    baseUrl: process.env.NVIDIA_BASE_URL,
    allowedOrigins: process.env.ALLOWED_ORIGINS,
  });
}

import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const MAX_DEV_BODY_BYTES = 32 * 1024;

function nvidiaChatDevPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'nvidia-chat-dev-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/chat', (req, res) => {
        const chunks: Uint8Array[] = [];
        let totalBytes = 0;
        let aborted = false;

        req.on('data', (chunk: Uint8Array) => {
          totalBytes += chunk.byteLength;
          if (totalBytes > MAX_DEV_BODY_BYTES) {
            aborted = true;
            res.statusCode = 413;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ error: 'Request payload too large.' }));
            req.destroy();
            return;
          }
          chunks.push(chunk);
        });

        req.on('end', async () => {
          if (aborted) return;
          try {
            const mod = (await server.ssrLoadModule('/api/_chatHandler.ts')) as {
              handleChatRequest: (
                request: Request,
                env: {
                  apiKey?: string;
                  model?: string;
                  baseUrl?: string;
                  allowedOrigins?: string;
                }
              ) => Promise<Response>;
            };

            const host = req.headers.host ?? 'localhost:5173';
            const protocol = 'http';
            const url = `${protocol}://${host}/api/chat`;
            const headers = new Headers();
            for (const [key, value] of Object.entries(req.headers)) {
              if (typeof value === 'string') headers.set(key, value);
              else if (Array.isArray(value)) headers.set(key, value.join(', '));
            }

            const bodyBytes = chunks.length > 0 ? Buffer.concat(chunks) : undefined;
            const request = new Request(url, {
              method: req.method ?? 'GET',
              headers,
              body: req.method === 'GET' || req.method === 'HEAD' ? undefined : bodyBytes,
            });

            const response = await mod.handleChatRequest(request, {
              apiKey: env.NVIDIA_API_KEY,
              model: env.NVIDIA_MODEL,
              baseUrl: env.NVIDIA_BASE_URL,
              allowedOrigins: env.ALLOWED_ORIGINS,
            });

            res.statusCode = response.status;
            response.headers.forEach((value, key) => {
              res.setHeader(key, value);
            });
            res.end(await response.text());
          } catch {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ error: 'Local chat handler error.' }));
          }
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), nvidiaChatDevPlugin(env)],
  };
});

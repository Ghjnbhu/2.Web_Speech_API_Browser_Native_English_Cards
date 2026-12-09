import { Redis } from '@upstash/redis';

export default async function handler(req, res) {
  try {
    const url = globalThis.process?.env?.UPSTASH_REDIS_REST_URL;
    const token = globalThis.process?.env?.UPSTASH_REDIS_REST_TOKEN;

    if (!url || !token) {
      return res.status(500).json({
        error: 'Missing env vars',
        url: url ? 'set' : 'missing',
        token: token ? 'set' : 'missing',
      });
    }

    const redis = new Redis({ url, token });
    const result = await redis.ping();
    res.status(200).json({ result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
// api/ping.js (Vercel Serverless Function)
import { Redis } from '@upstash/redis';

export default async function handler(req, res) {
  // process.env reads the server-side environment variable, not exposed to the browser
  const redis = Redis.fromEnv(); 
  const result = await redis.ping();
  res.status(200).json({ result });
}
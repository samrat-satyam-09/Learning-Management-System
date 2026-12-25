require('dotenv').config();
import { Redis } from 'ioredis';

const redisClient = () => {
  if (process.env.REDIS_URL) {
    console.log(`Redis Connected`);
    return process.env.REDIS_URL;
  }
  throw new Error('Redis Connection Failed');
};

export const redis = new Redis(redisClient(), {
  maxRetriesPerRequest: 3,

  retryStrategy(times) {
    if (times > 3) {
      console.error('[Redis] Max retries reached. Giving up.');
      return null;
    }
    return Math.min(times * 500, 2000);
  },

  reconnectOnError(err) {
    const stopErrors = ['ENOTFOUND', 'ECONNRESET', 'ETIMEDOUT'];
    if (stopErrors.some((code) => err.message.includes(code))) {
      console.error(`[Redis] Fatal error — reconnect disabled: ${err.message}`);
      return false;
    }
    return true;
  },
});

// ── Private flag — not exported directly to avoid circular export issue
let _isRedisReady = false;

// ── Exported getter function — use isRedisReady() in all files
export const isRedisReady = () => _isRedisReady;

redis.on('connect', () => {
  _isRedisReady = true;
  console.log('[Redis] Connected — serving from cache');
});

redis.on('ready', () => {
  _isRedisReady = true;
  console.log('[Redis] Ready');
});

redis.on('error', (err: Error) => {
  _isRedisReady = false;
  console.error('[Redis] Error:', err.message);
});

redis.on('close', () => {
  _isRedisReady = false;
  console.warn('[Redis] Connection closed — fallback to DB active');
});

redis.on('reconnecting', () => {
  console.log('[Redis] Reconnecting...');
});

redis.on('end', () => {
  _isRedisReady = false;
  console.warn('[Redis] Connection ended permanently');
});

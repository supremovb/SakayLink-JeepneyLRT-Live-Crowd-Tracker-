import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { Redis } from '@upstash/redis';

@Injectable()
export class RedisService implements OnModuleInit {
  private client: Redis;
  private readonly logger = new Logger(RedisService.name);

  onModuleInit() {
    this.client = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL || 'https://example.upstash.io',
      token: process.env.UPSTASH_REDIS_REST_TOKEN || 'your-token-here',
    });
    this.logger.log('Redis client initialized');
  }

  getClient(): Redis {
    return this.client;
  }

  async get<T = string>(key: string): Promise<T | null> {
    return this.client.get<T>(key);
  }

  async set(key: string, value: unknown, ttlSeconds?: number): Promise<void> {
    if (ttlSeconds) {
      await this.client.set(key, JSON.stringify(value), { ex: ttlSeconds });
    } else {
      await this.client.set(key, JSON.stringify(value));
    }
  }

  async incr(key: string): Promise<number> {
    return this.client.incr(key);
  }

  async decr(key: string): Promise<number> {
    return this.client.decr(key);
  }

  async expire(key: string, seconds: number): Promise<void> {
    await this.client.expire(key, seconds);
  }

  async hset(key: string, field: string, value: unknown): Promise<void> {
    await this.client.hset(key, { [field]: JSON.stringify(value) });
  }

  async hget<T = string>(key: string, field: string): Promise<T | null> {
    const val = await this.client.hget<string>(key, field);
    if (!val) return null;
    try {
      return JSON.parse(val) as T;
    } catch {
      return val as unknown as T;
    }
  }

  async hgetall<T extends Record<string, unknown> = Record<string, string>>(key: string): Promise<T | null> {
    return this.client.hgetall<T>(key);
  }

  async del(key: string): Promise<void> {
    await this.client.del(key);
  }

  async keys(pattern: string): Promise<string[]> {
    const result = await this.client.keys(pattern);
    return result;
  }

  async zadd(key: string, score: number, member: string): Promise<void> {
    await this.client.zadd(key, { score, member });
  }

  async zrangebyscore(key: string, min: number, max: number): Promise<string[]> {
    return this.client.zrange(key, min, max, { byScore: true });
  }

  async zcard(key: string): Promise<number> {
    return this.client.zcard(key);
  }

  async lpush(key: string, ...values: string[]): Promise<void> {
    await this.client.lpush<string>(key, ...values);
  }

  async lrange(key: string, start: number, stop: number): Promise<string[]> {
    return this.client.lrange(key, start, stop);
  }

  async ltrim(key: string, start: number, stop: number): Promise<void> {
    await this.client.ltrim(key, start, stop);
  }

  async sadd(key: string, ...members: string[]): Promise<void> {
    await (this.client.sadd as Function)(key, ...members);
  }

  async smembers(key: string): Promise<string[]> {
    return this.client.smembers(key);
  }

  async scard(key: string): Promise<number> {
    return this.client.scard(key);
  }

  async srem(key: string, ...members: string[]): Promise<void> {
    await this.client.srem<string>(key, ...members);
  }
}

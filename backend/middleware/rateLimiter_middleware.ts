import { Request, Response, NextFunction } from "express";
import { getClientIp } from "../utils/Ip";

type Bucket = {
    tokens: number;
    lastRefill: number;
}
const pool = new Map<string, Bucket>();

const MAX_TOKEN = process.env.MAX_REQUESTS_PER_MINUTE ? parseInt(process.env.MAX_REQUESTS_PER_MINUTE) : 10;
const REFILL_RATE = process.env.REFILL_RATE_PER_MINUTE ? parseInt(process.env.REFILL_RATE_PER_MINUTE) / 60 : 10/60

export function rateLimiter(req: Request,res: Response,next: NextFunction){
    // NOTE: In-memory rate limiter
    // - Works only for single-instance deployments
    // - No TTL, memory grows unbounded
    // - Used for learning / local testing

    const ip = getClientIp(req);
    const currentTime = Date.now();
    let bucket = pool.get(ip);

    if(!bucket){
        bucket = {
            tokens : MAX_TOKEN,
            lastRefill : currentTime
        }
        pool.set(ip, bucket);
        return next()
    }
    const timeElapsed = (currentTime - bucket.lastRefill)/1000;
    const refill = timeElapsed * REFILL_RATE;

    bucket.tokens = Math.min(MAX_TOKEN, bucket.tokens + refill);
    bucket.lastRefill = currentTime;

    if(bucket.tokens < 1){
        res.status(429).send("Too many requests - Rate limit exceeded. Please try again later.");
        return;
    }
    bucket.tokens -= 1;
    next();
}

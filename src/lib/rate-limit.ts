const requestLog = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(ip: string, limit = 15, windowMs = 60_000): boolean {
  const now = Date.now();
  const record = requestLog.get(ip);

  if (!record || now > record.resetAt) {
    requestLog.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (record.count >= limit) return false;
  record.count += 1;
  return true;
}

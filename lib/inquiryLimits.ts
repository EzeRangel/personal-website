// Send limit for the /services form. It lives in the memory of each server instance, so it
// slows down a simple bot but doesn't replace a rate limit rule in the Vercel Firewall.
const visitorWindow = 10 * 60 * 1000;
const visitorMax = 5;

const visitors = new Map<string, number[]>();

// False once the same address has sent `visitorMax` requests in the last 10 minutes.
export function allowRequest(visitor: string, now = Date.now()): boolean {
  for (const [key, times] of visitors) {
    if (now - times[times.length - 1] >= visitorWindow) visitors.delete(key);
  }
  const recent = (visitors.get(visitor) ?? []).filter((time) => now - time < visitorWindow);
  if (recent.length >= visitorMax) return false;
  visitors.set(visitor, [...recent, now]);
  return true;
}

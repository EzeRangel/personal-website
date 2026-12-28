// Send limits for the /services form. They live in the memory of each server instance, so they
// slow down a simple bot but don't replace a rate limit rule in the Vercel Firewall.
const visitorWindow = 10 * 60 * 1000;
const visitorMax = 5;
const replyWindow = 60 * 60 * 1000;
const replyMax = 20;

const visitors = new Map<string, number[]>();
let replies: number[] = [];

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

// Auto-replies go to an address nobody has verified, so they also have a cap for all visitors
// together. Past it, requests still arrive; only the auto-reply is skipped.
export function allowAutoReply(now = Date.now()): boolean {
  replies = replies.filter((time) => now - time < replyWindow);
  if (replies.length >= replyMax) return false;
  replies.push(now);
  return true;
}

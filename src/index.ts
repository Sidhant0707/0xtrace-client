export interface TracePayload {
  sessionId: string;
  stepIndex: number;
  model: string;
  messages: any[];
  latencyMs: number;
  tokensIn: number;
  tokensOut: number;
  estimatedCostUsd: number;
  isStream?: boolean;
}


// Import process for Node.js type support

export async function traceLlmCall(payload: TracePayload) {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!redisUrl || !redisToken) return;

  try {
    fetch(`${redisUrl}/lpush/0xtrace_queue`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redisToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...payload,
        timestamp: new Date().toISOString(),
      }),
    }).catch((e) => console.error(e));
  } catch (error) {
    console.error(error);
  }
}
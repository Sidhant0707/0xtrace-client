interface TracePayload {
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
declare function traceLlmCall(payload: TracePayload): Promise<void>;

export { type TracePayload, traceLlmCall };

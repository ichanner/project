import Anthropic from "@anthropic-ai/sdk";

export const client = new Anthropic();

export const MODEL = process.env.EXTRACTO_MODEL || "claude-sonnet-4-6";

// Per-1M-token pricing for Sonnet 4.6 (USD). Used for ballpark cost estimation
// in the dashboard. Adjust if EXTRACTO_MODEL is changed.
export const PRICING = {
  inputPerMillion: 3.0,
  outputPerMillion: 15.0,
  cacheReadPerMillion: 0.3,
  cacheWritePerMillion: 3.75,
};

export function estimateCost(usage) {
  if (!usage) return 0;
  const input = (usage.input_tokens ?? 0) * PRICING.inputPerMillion;
  const output = (usage.output_tokens ?? 0) * PRICING.outputPerMillion;
  const cacheRead = (usage.cache_read_input_tokens ?? 0) * PRICING.cacheReadPerMillion;
  const cacheWrite =
    (usage.cache_creation_input_tokens ?? 0) * PRICING.cacheWritePerMillion;
  return (input + output + cacheRead + cacheWrite) / 1_000_000;
}

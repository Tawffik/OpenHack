/**
 * Hosted OpenAI-compatible providers offered by name. Each one is saved as a
 * custom endpoint (Chat Completions, bearer key) at its base URL; first-run
 * setup and Settings · Provider list the same presets.
 */
export interface ProviderPreset { key: string; brand: string; label: string; baseUrl: string }

export const PROVIDER_PRESETS: readonly ProviderPreset[] = [
  { key: "openrouter", brand: "openrouter", label: "OpenRouter", baseUrl: "https://openrouter.ai/api/v1" },
  { key: "together", brand: "together", label: "Together AI", baseUrl: "https://api.together.xyz/v1" },
  { key: "fireworks", brand: "fireworks", label: "Fireworks AI", baseUrl: "https://api.fireworks.ai/inference/v1" },
  { key: "groq", brand: "groq", label: "Groq", baseUrl: "https://api.groq.com/openai/v1" },
  { key: "deepseek", brand: "deepseek", label: "DeepSeek", baseUrl: "https://api.deepseek.com/v1" },
  { key: "mistral", brand: "mistral", label: "Mistral AI", baseUrl: "https://api.mistral.ai/v1" },
  { key: "xai", brand: "xai", label: "xAI", baseUrl: "https://api.x.ai/v1" },
  { key: "cerebras", brand: "cerebras", label: "Cerebras", baseUrl: "https://api.cerebras.ai/v1" },
];

// Scheme and host are case-insensitive; the path is not, so a custom endpoint
// at /V1 is not the preset at /v1. Credentials in the URL never match a preset.
export const normalizeUrl = (url: string) => {
  const trimmed = url.trim().replace(/\/+$/, "");
  try {
    const parsed = new URL(trimmed);
    if (parsed.username || parsed.password) return trimmed;
    return `${parsed.protocol.toLowerCase()}//${parsed.host.toLowerCase()}${parsed.pathname.replace(/\/+$/, "")}${parsed.search}${parsed.hash}`;
  } catch { return trimmed; }
};

/** The preset a saved endpoint was made from, if its URL is a preset's. */
export function presetForUrl(baseUrl: string): ProviderPreset | undefined {
  const url = normalizeUrl(baseUrl);
  return PROVIDER_PRESETS.find((preset) => normalizeUrl(preset.baseUrl) === url);
}

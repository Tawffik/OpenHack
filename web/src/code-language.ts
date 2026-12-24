const aliases: Record<string, string> = {
  tsx: "typescript", jsx: "javascript", mjs: "javascript", cjs: "javascript",
  vue: "xml", svelte: "xml", h: "c", hpp: "cpp", kts: "kotlin", gemfile: "ruby",
  procfile: "bash", toml: "ini", conf: "ini", config: "ini", gql: "graphql",
  mts: "typescript", cts: "typescript", pyi: "python", env: "ini",
};

export function codeLanguage(path: string): string {
  const base = path.toLowerCase().split(/[\\/]/).pop() ?? "";
  // Dockerfile.dev / Makefile.local name their grammar before the suffix.
  if (base.startsWith("dockerfile")) return "dockerfile";
  if (base.startsWith("makefile")) return "makefile";
  const key = base.split(".").pop() ?? "";
  if (!/^[a-z0-9_+-]+$/.test(key)) return "";
  return Object.hasOwn(aliases, key) ? aliases[key]! : key;
}

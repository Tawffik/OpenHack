const preferenceKey = "openhack-source-editor";

export function readSourceEditor(): string | undefined {
  try { return localStorage.getItem(preferenceKey)?.trim() || undefined; }
  catch { return undefined; }
}

export function saveSourceEditor(editor: string) {
  try {
    const value = editor.trim();
    if (value) localStorage.setItem(preferenceKey, value);
    else localStorage.removeItem(preferenceKey);
  } catch {}
}

const MAX_KEYWORD_LENGTH = 30;

export function normalizeKeyword(keyword: string): string {
  return keyword.trim().toUpperCase().slice(0, MAX_KEYWORD_LENGTH);
}

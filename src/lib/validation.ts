export const PLAYER_TAG_MIN_LENGTH = 3;
export const PLAYER_TAG_MAX_LENGTH = 4;
export const PLAYER_TAG_REGEX = /^[A-Z0-9]{3,4}$/;

export function normalizePlayerTag(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, PLAYER_TAG_MAX_LENGTH);
}

export function getPlayerTagError(value: string): string | undefined {
  if (value.length < PLAYER_TAG_MIN_LENGTH) {
    return "Name required (3-4 letters or numbers)";
  }
  return undefined;
}

export function isPlayerTagValid(value: string): boolean {
  return PLAYER_TAG_REGEX.test(value);
}

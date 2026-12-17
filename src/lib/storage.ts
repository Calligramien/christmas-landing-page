/**
 * localStorage can throw (private browsing, blocked cookies, some embedded viewers).
 * These helpers never throw: the page simply forgets the value.
 */
export function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Nothing to do: remembering the choice is a comfort, not a requirement.
  }
}

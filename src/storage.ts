import type { ShoppingList } from "./types";

const STORAGE_KEY = "shopping-lists-v1";

/**
 * Elmentett bevásárlólisták betöltése a localStorage-ből.
 */
export function loadShoppingLists(): ShoppingList[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw) as ShoppingList[];
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed;
  } catch {
    return [];
  }
}

/**
 * Bevásárlólisták mentése a localStorage-be.
 * @param lists A mentendő listák tömbje.
 */
export function saveShoppingLists(lists: ShoppingList[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lists));
}

/** Egy bevásárlólista egy sora. */
export type ShoppingItem = {
  /** Egyedi azonosító a listán belül. */
  id: number;
  /** A termék neve. */
  name: string;
  /** A megvásárolandó mennyiség. */
  quantity: number;
  /** Mértékegység, pl. kg, db, l. */
  unit: string;
  /** Kategória, pl. zöldség, tejtermék. */
  category: string;
  /** Meg van-e már vásárolva a tétel. */
  purchased: boolean;
};

/** Egy elmentett bevásárlólista. */
export type ShoppingList = {
  /** Egyedi azonosító a listához. */
  id: number;
  /** A lista neve (pl. „Hétvégi bevásárlás”). */
  name: string;
  /** A listához tartozó tételek. */
  items: ShoppingItem[];
};

/** Rendelési mód a táblázathoz. */
export type SortMode = "name" | "category" | "status";

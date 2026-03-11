import type { ShoppingItem, SortMode } from "../../types";
import { ItemRow } from "./ItemRow";
import { EmptyRow } from "./EmptyRow";

/** Az ItemTable komponens props-ai. */
export type ItemTableProps = {
  items: ShoppingItem[];
  sortMode: SortMode;
  onUpdateItem: (id: number, patch: Partial<ShoppingItem>) => void;
  onDeleteItem: (id: number) => void;
};

/** A bevásárló tételek táblázatos megjelenítése. */
export function ItemTable({
  items,
  sortMode,
  onUpdateItem,
  onDeleteItem,
}: ItemTableProps) {
  const sortedItems = [...items].sort((a, b) => {
    if (sortMode === "name") {
      return a.name.localeCompare(b.name);
    }
    if (sortMode === "category") {
      return a.category.localeCompare(b.category);
    }
    if (a.purchased === b.purchased) {
      return a.name.localeCompare(b.name);
    }
    return a.purchased ? 1 : -1;
  });

  return (
    <table class="ItemTable">
      <thead>
        <tr>
          <th>✔</th>
          <th>Név</th>
          <th>Mennyiség</th>
          <th>Egység</th>
          <th>Kategória</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {sortedItems.length === 0 ? (
          <EmptyRow colSpan={6} />
        ) : (
          sortedItems.map((item) => (
            <ItemRow
              key={item.id}
              item={item}
              onUpdateItem={onUpdateItem}
              onDeleteItem={onDeleteItem}
            />
          ))
        )}
      </tbody>
    </table>
  );
}

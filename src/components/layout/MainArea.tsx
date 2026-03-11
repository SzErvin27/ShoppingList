import type { ShoppingList, SortMode } from "../../types";
import { MainHeader } from "./MainHeader";
import { EmptyState } from "./EmptyState";
import { ItemForm } from "../items/ItemForm";
import { ItemTable } from "../items/ItemTable";
import { ItemsSummary } from "../items/ItemsSummary";

/**
 * A fő tartalmi területet megjelenítő komponens.
 * A kiválasztott bevásárlólista adataiért felel.
 */
type MainAreaProps = {
  selectedList: ShoppingList | null;
  sortMode: SortMode;
  onChangeSort: (mode: SortMode) => void;
  onAddItem: (
    name: string,
    quantity: number,
    unit: string,
    category: string
  ) => void;
  onUpdateItem: (id: number, patch: any) => void;
  onDeleteItem: (id: number) => void;
  onDeleteList: () => void;
};

export function MainArea({
  selectedList,
  sortMode,
  onChangeSort,
  onAddItem,
  onUpdateItem,
  onDeleteItem,
  onDeleteList,
}: MainAreaProps) {
  // Ha nincs kiválasztott lista
  if (!selectedList) {
    return (
      <main class="MainArea">
        <EmptyState message="" />
      </main>
    );
  }

  return (
    <main class="MainArea">
      <MainHeader
        list={selectedList}
        sortMode={sortMode}
        onChangeSort={onChangeSort}
        onDeleteList={onDeleteList}
      />

      <ItemsSummary items={selectedList.items} />

      <ItemForm onAdd={onAddItem} />

      <ItemTable
        items={selectedList.items}
        sortMode={sortMode}
        onUpdateItem={onUpdateItem}
        onDeleteItem={onDeleteItem}
      />
    </main>
  );
}

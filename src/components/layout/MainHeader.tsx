import type { SortMode, ShoppingList } from "../../types";

type MainHeaderProps = {
  list: ShoppingList | null;
  sortMode: SortMode;
  onChangeSort: (mode: SortMode) => void;
  onDeleteList: () => void;
};

/**
 * A kiválasztott lista fejlécét megjelenítő komponens.
 */
export function MainHeader({
  list,
  sortMode,
  onChangeSort,
  onDeleteList,
}: MainHeaderProps) {
  if (!list) {
    return null;
  }

  return (
    <div class="MainHeader">
      <h2>{list.name}</h2>

      <div class="MainHeader-actions">
        <select
          value={sortMode}
          onChange={(e) =>
            onChangeSort(e.currentTarget.value as SortMode)
          }
        >
          <option value="name">Név szerint</option>
          <option value="category">Kategória szerint</option>
          <option value="status">Státusz szerint</option>
        </select>

        <button
          type="button"
          class="danger"
          onClick={onDeleteList}
        >
          Lista törlése
        </button>
      </div>
    </div>
  );
}

import type { SortMode } from "../../types";

/** Az SortSelector komponens props-ai. */
type SortSelectorProps = {
  sortMode: SortMode;
  onChangeSort: (mode: SortMode) => void;
};

/** A rendezési mód kiválasztó megjelenítése. */
export function SortSelector({ sortMode, onChangeSort }: SortSelectorProps) {
  return (
    <div class="App-sort">
      <label>
        Rendezés:
        <select
          value={sortMode}
          onChange={(e) => onChangeSort(e.currentTarget.value as SortMode)}
        >
          <option value="name">Név szerint</option>
          <option value="category">Kategória szerint</option>
          <option value="status">Státusz szerint</option>
        </select>
      </label>
    </div>
  );
}

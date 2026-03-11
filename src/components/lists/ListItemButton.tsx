import type { ShoppingList } from "../../types";

/** Az ListItemButton komponens props-ai. */
type ListItemButtonProps = {
  list: ShoppingList;
  selected: boolean;
  onClick: () => void;
};

/** A lista elem gomb megjelenítése. */
export function ListItemButton({
  list,
  selected,
  onClick,
}: ListItemButtonProps) {
  return (
    <button
      type="button"
      class={"ListSelector-item" + (selected ? " selected" : "")}
      onClick={onClick}
    >
      {list.name}
      <span class="badge">{list.items.length}</span>
    </button>
  );
}

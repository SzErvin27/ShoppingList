import { useState } from "preact/hooks";
import type { ShoppingList } from "../../types";
import { ListCreateForm } from "./ListCreateForm";
import { ListItemButton } from "./ListItemButton";

/** Az ListSelector komponens props-ai. */
export type ListSelectorProps = {
  lists: ShoppingList[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  onCreate: (name: string) => void;
};

/** A lista kiválasztó megjelenítése. */
export function ListSelector({
  lists,
  selectedId,
  onSelect,
  onCreate,
}: ListSelectorProps) {
  const [newListName, setNewListName] = useState("");

  // Új lista létrehozásának kezelése
  function handleCreate() {
    const trimmed = newListName.trim();
    if (!trimmed) return;
    onCreate(trimmed);
    setNewListName("");
  }

  return (
    <aside class="ListSelector">
      <h2>Listák</h2>

      <ListCreateForm
        name={newListName}
        onNameChange={setNewListName}
        onCreate={handleCreate}
      />

      <ul class="ListSelector-list">
        {lists.map((list) => (
          <li key={list.id}>
            <ListItemButton
              list={list}
              selected={list.id === selectedId}
              onClick={() => onSelect(list.id)}
            />
          </li>
        ))}
      </ul>
    </aside>
  );
}

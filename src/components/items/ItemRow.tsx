import type { ShoppingItem } from "../../types";

/** Az ItemRow komponens props-ai. */
type ItemRowProps = {
  item: ShoppingItem;
  onUpdateItem: (id: number, patch: Partial<ShoppingItem>) => void;
  onDeleteItem: (id: number) => void;
};

/** Egy sor megjelenítése a bevásárló tételhez. */
export function ItemRow({ item, onUpdateItem, onDeleteItem }: ItemRowProps) {
  return (
    <tr class={item.purchased ? "purchased" : ""}>
      <td>
        <input
          type="checkbox"
          checked={item.purchased}
          onChange={() =>
            onUpdateItem(item.id, { purchased: !item.purchased })
          }
        />
      </td>
      <td>
        <input
          type="text"
          value={item.name}
          onInput={(e) =>
            onUpdateItem(item.id, { name: e.currentTarget.value })
          }
        />
      </td>
      <td>
        <input
          type="number"
          min="0"
          step="0.01"
          value={item.quantity}
          onInput={(e) =>
            onUpdateItem(item.id, {
              quantity: Number(e.currentTarget.value) || 0,
            })
          }
        />
      </td>
      <td>
        <input
          type="text"
          value={item.unit}
          onInput={(e) =>
            onUpdateItem(item.id, { unit: e.currentTarget.value })
          }
        />
      </td>
      <td>
        <input
          type="text"
          value={item.category}
          onInput={(e) =>
            onUpdateItem(item.id, { category: e.currentTarget.value })
          }
        />
      </td>
      <td>
        <button type="button" onClick={() => onDeleteItem(item.id)}>
          Törlés
        </button>
      </td>
    </tr>
  );
}

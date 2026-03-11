import { useState } from "preact/hooks";

/** Az ItemForm komponens props-ai. */
export type ItemFormProps = {
  onAdd: (name: string, quantity: number, unit: string, category: string) => void;
};

/** Egy űrlap új bevásárló tétel hozzáadásához. */
export function ItemForm({ onAdd }: ItemFormProps) {
  const [name, setName] = useState(""); // Termék neve
  const [quantity, setQuantity] = useState("1"); // Mennyiség
  const [unit, setUnit] = useState("db"); // Mértékegység
  const [category, setCategory] = useState(""); // Kategória

  /** Űrlap beküldésének kezelése. */
  function handleSubmit(e: Event) {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      return;
    }
    const q = Number(quantity) || 1;
    onAdd(trimmedName, q, unit.trim(), category.trim());
    // Űrlap mezők alaphelyzetbe állítása
    setName("");
    setQuantity("1");
    setCategory("");
  }

  return (
    <form class="ItemForm" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Termék neve"
        value={name}
        onInput={(e) => setName(e.currentTarget.value)}
      />
      <input
        type="number"
        min="0"
        step="0.01"
        placeholder="Mennyiség"
        value={quantity}
        onInput={(e) => setQuantity(e.currentTarget.value)}
      />
      <input
        type="text"
        placeholder="Egység (db, kg, l...)"
        value={unit}
        onInput={(e) => setUnit(e.currentTarget.value)}
      />
      <input
        type="text"
        placeholder="Kategória"
        value={category}
        onInput={(e) => setCategory(e.currentTarget.value)}
      />
      <button type="submit">Hozzáadás</button>
    </form>
  );
}

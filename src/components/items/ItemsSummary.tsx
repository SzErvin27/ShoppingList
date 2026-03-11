import type { ShoppingItem } from "../../types";

/** Az ItemsSummary komponens props-ai. */
type ItemsSummaryProps = {
  items: ShoppingItem[];
};

/** Összefoglaló megjelenítése a bevásárló tételekről. */
export function ItemsSummary({ items }: ItemsSummaryProps) {
  const total = items.length;
  const purchased = items.filter((i) => i.purchased).length;
  const remaining = total - purchased;

  if (total === 0) {
    return null;
  }

  return (
    <div class="ItemsSummary">
      <span>Összes tétel: {total}</span>
      <span>Megvásárolva: {purchased}</span>
      <span>Hátralévő: {remaining}</span>
    </div>
  );
}

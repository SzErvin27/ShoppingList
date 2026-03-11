/** Az EmptyRow komponens props-ai. */
type EmptyRowProps = {
  colSpan: number;
};

/** Üres sor megjelenítése, ha nincs egyetlen tétel sem a listában. */
export function EmptyRow({ colSpan }: EmptyRowProps) {
  return (
    <tr>
      <td colSpan={colSpan} class="empty">
        Még nincs egyetlen tétel sem ebben a listában.
      </td>
    </tr>
  );
}

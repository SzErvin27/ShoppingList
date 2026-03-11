/** Az EmptyState komponens props-ai. */
type EmptyStateProps = {
  message: string;
};

/** Üres állapot megjelenítése. */
export function EmptyState({ message }: EmptyStateProps) {
  return <p class="App-empty">{message}</p>;
}

/** Az ListCreateForm komponens props-ai. */
type ListCreateFormProps = {
  name: string;
  onNameChange: (value: string) => void;
  onCreate: () => void;
};

/** A lista létrehozó űrlap megjelenítése. */
export function ListCreateForm({
  name,
  onNameChange,
  onCreate,
}: ListCreateFormProps) {
  function handleSubmit(e: Event) {
    e.preventDefault();
    onCreate();
  }

  return (
    <form class="ListSelector-create" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Új lista neve"
        value={name}
        onInput={(e) => onNameChange(e.currentTarget.value)}
      />
      <button type="submit">+ Lista</button>
    </form>
  );
}

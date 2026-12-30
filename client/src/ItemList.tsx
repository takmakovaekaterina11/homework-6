interface Props {
  items: { id: number; title: string; author: string }[];
  loading: boolean;
  error: string | null;
}

export default function ItemList({ items, loading, error }: Props) {
  if (error) return <p>{error}</p>;
  if (loading) return <p>Загрузка…</p>;
  if (items.length === 0) return <p>Записей нет</p>;
  return (
    <ul>
      {items.map((i) => (
        <li key={i.id}>
          {i.title} — {i.author}
        </li>
      ))}
    </ul>
  );
}
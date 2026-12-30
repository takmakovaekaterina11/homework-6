import { useState } from 'react';

interface Props {
  onAdd: (item: { id: number; title: string; author: string }) => void;
}

export default function ItemForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !title.trim()) {
      setError('Название обязательно');
      return;
    }
    setError(null);
    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, author }),
      });
      if (!res.ok) {
        setError('Сервер отклонил запись');
        return;
      }
      onAdd(await res.json());
      setTitle('');
      setAuthor('');
    } catch {
      setError('Сервер недоступен');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Название" />
      <input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Автор" />
      {error && <p role="alert">{error}</p>}
      <button type="submit">Добавить</button>
    </form>
  );
}
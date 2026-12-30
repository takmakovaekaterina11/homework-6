import { useEffect, useState } from 'react';
import ItemForm from './ItemForm';
import ItemList from './ItemList';

export interface Item {
  id: number;
  title: string;
  author: string;
}

export default function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/items')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('Ошибка загрузки'))))
      .then(setItems)
      .catch(() => setError('Не удалось загрузить список'))
      .finally(() => setLoading(false));
  }, []);

  const addItem = (item: Item) => setItems((prev) => [...prev, item]);

  return (
    <main>
      <h1>Книги</h1>
      <ItemForm onAdd={addItem} />
      <ItemList items={items} loading={loading} error={error} />
    </main>
  );
}
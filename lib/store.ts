export interface Item {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

const items: Item[] = [
  {
    id: "1",
    title: "サンプルメモ",
    content: "これはサンプルのメモです。編集・削除できます。",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export function getItems(): Item[] {
  return [...items].reverse();
}

export function getItem(id: string): Item | undefined {
  return items.find((item) => item.id === id);
}

export function createItem(title: string, content: string): Item {
  const item: Item = {
    id: Date.now().toString(),
    title,
    content,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  items.push(item);
  return item;
}

export function updateItem(
  id: string,
  title: string,
  content: string
): Item | null {
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return null;
  items[index] = {
    ...items[index],
    title,
    content,
    updatedAt: new Date().toISOString(),
  };
  return items[index];
}

export function deleteItem(id: string): boolean {
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return false;
  items.splice(index, 1);
  return true;
}

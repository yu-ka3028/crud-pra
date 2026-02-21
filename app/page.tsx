"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Item {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export default function Home() {
  const [items, setItems] = useState<Item[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchItems = async () => {
    const res = await fetch("/api/items");
    const data = await res.json();
    setItems(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setIsLoading(true);
    await fetch("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });
    setTitle("");
    setContent("");
    await fetchItems();
    setIsLoading(false);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !title.trim() || !content.trim()) return;
    setIsLoading(true);
    await fetch(`/api/items/${editingItem.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });
    setEditingItem(null);
    setTitle("");
    setContent("");
    await fetchItems();
    setIsLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("このメモを削除しますか？")) return;
    setIsLoading(true);
    await fetch(`/api/items/${id}`, { method: "DELETE" });
    await fetchItems();
    setIsLoading(false);
  };

  const startEdit = (item: Item) => {
    setEditingItem(item);
    setTitle(item.title);
    setContent(item.content);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingItem(null);
    setTitle("");
    setContent("");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          メモ管理
        </h1>

        {/* 入力フォーム */}
        <motion.form
          onSubmit={editingItem ? handleUpdate : handleCreate}
          layout
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8 space-y-4"
        >
          <h2 className="text-base font-semibold text-gray-700">
            {editingItem ? "メモを編集" : "新しいメモを追加"}
          </h2>
          <input
            type="text"
            placeholder="タイトル"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <textarea
            placeholder="内容"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
            required
          />
          <div className="flex gap-2">
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.93 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-lg text-sm transition-colors disabled:opacity-50 cursor-pointer"
            >
              {editingItem ? "更新する" : "追加する"}
            </motion.button>
            <AnimatePresence>
              {editingItem && (
                <motion.button
                  type="button"
                  onClick={cancelEdit}
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto", transition: { type: "spring", stiffness: 300, damping: 20 } }}
                  exit={{ opacity: 0, width: 0, transition: { duration: 0.25 } }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.93 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 rounded-lg text-sm transition-colors cursor-pointer overflow-hidden"
                >
                  キャンセル
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </motion.form>

        {/* メモ一覧 */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {items.length === 0 ? (
              <motion.p
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center text-gray-400 py-12"
              >
                メモがありません。追加してみましょう。
              </motion.p>
            ) : (
              items.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: 80, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -80, scale: 0.95, transition: { duration: 0.35 } }}
                  transition={{ type: "spring", stiffness: 220, damping: 16, delay: index * 0.07 }}
                  className={`bg-white rounded-xl shadow-sm border p-5 space-y-2 transition-colors ${
                    editingItem?.id === item.id
                      ? "border-blue-300"
                      : "border-gray-100"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-semibold text-gray-800">{item.title}</h3>
                    <div className="flex gap-3 shrink-0">
                      <motion.button
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.85 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                        onClick={() => startEdit(item)}
                        className="text-xs text-blue-500 hover:text-blue-700 font-medium cursor-pointer"
                      >
                        編集
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.85 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                        onClick={() => handleDelete(item.id)}
                        className="text-xs text-red-400 hover:text-red-600 font-medium cursor-pointer"
                      >
                        削除
                      </motion.button>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 whitespace-pre-wrap">
                    {item.content}
                  </p>
                  <p className="text-xs text-gray-400">
                    更新: {new Date(item.updatedAt).toLocaleString("ja-JP")}
                  </p>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

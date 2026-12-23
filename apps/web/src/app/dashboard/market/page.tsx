"use client";

import { useState } from "react";
import { Sparkles, Plus, ShoppingCart, Check, Trash2 } from "lucide-react";
import { useKitchen } from "@/context/kitchen-context";

export default function MarketPage() {
  const [newItemName, setNewItemName] = useState("");
  const { shoppingList, setShoppingList, handleClearShoppingList, handleGenerateNewList } =
    useKitchen();

  const toggleItem = (id: number) => {
    setShoppingList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    setShoppingList((prev) => [
      { id: Date.now(), name: newItemName.trim(), category: "Groceries", checked: false },
      ...prev,
    ]);
    setNewItemName("");
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900">Market List</h2>
          <p className="text-sm text-zinc-500">
            Keep track of staples and fresh produce for your next grocery run.
          </p>
        </div>
        <button
          type="button"
          onClick={handleGenerateNewList}
          className="btn-secondary px-4 py-2 text-sm"
        >
          <Sparkles className="w-4 h-4 text-teal-700" />
          Suggest Essentials
        </button>
      </div>

      {/* Quick Add */}
      <form onSubmit={addItem} className="flex gap-2.5">
        <input
          type="text"
          value={newItemName}
          onChange={(e) => setNewItemName(e.target.value)}
          placeholder="Add an item (e.g. Avocados)..."
          className="input-field flex-1"
        />
        <button type="submit" className="btn-primary px-5 py-2.5 text-sm">
          <Plus className="w-4 h-4" />
          Add
        </button>
      </form>

      <div className="surface-card p-6">
        {shoppingList.length === 0 ? (
          <div className="py-12 text-center">
            <div className="w-12 h-12 mx-auto rounded-xl bg-[#F4F3EF] flex items-center justify-center mb-4">
              <ShoppingCart className="w-5 h-5 text-zinc-400" />
            </div>
            <h3 className="text-base font-bold text-zinc-900 mb-1">Your market list is empty</h3>
            <p className="text-sm text-zinc-500">
              Add an item above or click &ldquo;Suggest Essentials&rdquo; to get started.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {shoppingList.map((item) => (
              <div
                key={item.id}
                onClick={() => toggleItem(item.id)}
                className={`flex items-center justify-between p-3.5 rounded-xl border transition-colors cursor-pointer ${
                  item.checked
                    ? "bg-[#FAF9F6] border-[#E7E5E0]/60 opacity-65"
                    : "bg-white border-[#E7E5E0] hover:bg-[#FAF9F6]"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                      item.checked
                        ? "bg-teal-700 border-teal-700 text-white"
                        : "bg-white border-zinc-300"
                    }`}
                  >
                    {item.checked && <Check className="w-3.5 h-3.5" />}
                  </div>
                  <div>
                    <p
                      className={`font-semibold text-sm ${
                        item.checked ? "line-through text-zinc-400" : "text-zinc-900"
                      }`}
                    >
                      {item.name}
                    </p>
                    <p className="text-xs text-zinc-500">{item.category}</p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label={`Delete ${item.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setShoppingList((prev) => prev.filter((i) => i.id !== item.id));
                  }}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}

            <div className="pt-4 flex justify-end">
              <button
                type="button"
                onClick={handleClearShoppingList}
                className="btn-secondary px-4 py-2 text-xs text-zinc-600"
              >
                Clear All Items
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

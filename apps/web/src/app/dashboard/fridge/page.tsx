"use client";

import { useState } from "react";
import {
  Camera,
  Plus,
  Sparkles,
  Package,
  Trash2,
  Carrot,
  Apple,
  Milk,
  Beef,
} from "lucide-react";
import { useKitchen, CATEGORIES, type Ingredient } from "@/context/kitchen-context";

const getCategoryVisual = (category: string) => {
  const cat = category.toLowerCase();
  if (cat.includes("veg")) {
    return { icon: <Carrot className="w-4 h-4" />, style: "bg-orange-50 text-orange-600" };
  }
  if (cat.includes("fruit")) {
    return { icon: <Apple className="w-4 h-4" />, style: "bg-rose-50 text-rose-600" };
  }
  if (cat.includes("dairy")) {
    return { icon: <Milk className="w-4 h-4" />, style: "bg-sky-50 text-sky-600" };
  }
  if (cat.includes("meat") || cat.includes("chicken") || cat.includes("beef")) {
    return { icon: <Beef className="w-4 h-4" />, style: "bg-red-50 text-red-600" };
  }
  return { icon: <Package className="w-4 h-4" />, style: "bg-stone-100 text-stone-600" };
};

const getStatusBadge = (status: Ingredient["status"]) => {
  if (status === "critical") return "bg-red-50 text-red-700 border border-red-200/80";
  if (status === "warning") return "bg-amber-50 text-amber-700 border border-amber-200/80";
  return "bg-emerald-50 text-emerald-700 border border-emerald-200/80";
};

export default function FridgePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const {
    inventory,
    searchQuery,
    handleScan,
    setIsAddModalOpen,
    handleRemoveIngredient,
    handleGenerateRecipe,
  } = useKitchen();

  const filtered = inventory.filter(
    (item) =>
      (item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (selectedCategory === "All" ||
        item.category.toLowerCase() === selectedCategory.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900">Fridge Inventory</h2>
          <p className="text-sm text-zinc-500">
            Track freshness at a glance and rescue ingredients before they spoil.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button type="button" onClick={handleScan} className="btn-secondary px-4 py-2 text-sm">
            <Camera className="w-4 h-4" />
            Scan Photo
          </button>
          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="btn-primary px-4 py-2 text-sm"
          >
            <Plus className="w-4 h-4" />
            Add Item
          </button>
          {inventory.length > 0 && (
            <button
              type="button"
              onClick={handleGenerateRecipe}
              className="btn-secondary px-4 py-2 text-sm text-teal-800 border-teal-200 bg-teal-50/70 hover:bg-teal-100/70"
            >
              <Sparkles className="w-4 h-4" />
              Cook With This
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? "bg-zinc-900 text-white"
                  : "bg-white text-zinc-600 border border-[#E7E5E0] hover:bg-[#F4F3EF]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card p-12 text-center">
          <div className="w-12 h-12 mx-auto rounded-xl bg-[#F4F3EF] flex items-center justify-center mb-4">
            <Package className="w-6 h-6 text-zinc-400" />
          </div>
          <h3 className="text-base font-bold text-zinc-900 mb-1">No ingredients yet</h3>
          <p className="text-sm text-zinc-500 mb-5">
            Upload a fridge photo or add ingredients manually to get started.
          </p>
          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="btn-primary px-4 py-2.5 text-sm"
          >
            <Plus className="w-4 h-4" />
            Add First Ingredient
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((item) => {
            const visual = getCategoryVisual(item.category);
            return (
              <div
                key={item.id}
                className="surface-card-hover p-4 flex flex-col justify-between group relative"
              >
                <button
                  type="button"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => handleRemoveIngredient(item.id)}
                  className="absolute top-3 right-3 p-1.5 rounded-lg text-zinc-400 opacity-70 group-hover:opacity-100 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-3 mb-4 pr-7">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${visual.style}`}
                  >
                    {visual.icon}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-sm text-zinc-900 truncate">{item.name}</h4>
                    <p className="text-xs text-zinc-500 truncate">
                      {item.quantity} &middot; {item.category}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E7E5E0]/70">
                  <span className="text-xs text-zinc-500">Expires</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-semibold text-xs ${getStatusBadge(
                      item.status
                    )}`}
                  >
                    {item.expires}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

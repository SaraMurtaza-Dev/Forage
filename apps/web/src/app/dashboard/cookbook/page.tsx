"use client";

import Link from "next/link";
import { Sparkles, UtensilsCrossed, Package, Clock, ArrowRight } from "lucide-react";
import { useKitchen } from "@/context/kitchen-context";

export default function CookbookPage() {
  const { recipes, inventory, searchQuery, handleGenerateRecipe, setSelectedRecipe } = useKitchen();

  const filteredRecipes = recipes.filter((r) =>
    r.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const hasInventory = inventory.length > 0;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900">AI Cookbook</h2>
          <p className="text-sm text-zinc-500">
            Zero-waste recipes crafted around your current fridge inventory.
          </p>
        </div>
        <button
          type="button"
          onClick={handleGenerateRecipe}
          className="btn-primary px-4 py-2.5 text-sm"
        >
          <Sparkles className="w-4 h-4" />
          Generate Recipe
        </button>
      </div>

      {filteredRecipes.length === 0 ? (
        <div className="surface-card p-12 text-center">
          <div className="w-12 h-12 mx-auto rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4">
            <UtensilsCrossed className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-zinc-900 mb-1">Your cookbook is empty</h3>
          <p className="text-sm text-zinc-500 mb-5 max-w-md mx-auto">
            {hasInventory
              ? "Your ingredients are ready! Generate a tailored recipe in one click."
              : "Add or scan ingredients in My Fridge first, then generate custom recipes here."}
          </p>
          {hasInventory ? (
            <button
              type="button"
              onClick={handleGenerateRecipe}
              className="btn-primary px-4 py-2.5 text-sm"
            >
              <Sparkles className="w-4 h-4" />
              Generate Recipe
            </button>
          ) : (
            <Link href="/dashboard/fridge" className="btn-primary px-4 py-2.5 text-sm">
              <Package className="w-4 h-4" />
              Go to My Fridge
            </Link>
          )}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredRecipes.map((r) => (
            <div
              key={r.id}
              onClick={() => setSelectedRecipe(r)}
              className="surface-card-hover overflow-hidden flex flex-col justify-between cursor-pointer"
            >
              <div className="p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 font-semibold text-xs">
                    {r.difficulty}
                  </span>
                  <span className="text-xs font-medium text-zinc-500 inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {r.time}
                  </span>
                </div>

                <h4 className="text-base font-bold text-zinc-900 leading-snug mb-2">{r.title}</h4>
                {r.whyThisRecipe && (
                  <p className="text-xs text-zinc-500 line-clamp-2 mb-4 leading-relaxed">
                    {r.whyThisRecipe}
                  </p>
                )}

                {r.instructions[0] && (
                  <div className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]/80">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                      Step 1
                    </p>
                    <p className="text-xs text-zinc-700 line-clamp-2 leading-relaxed">
                      {r.instructions[0]}
                    </p>
                  </div>
                )}
              </div>

              <div className="px-5 py-3.5 bg-[#FAF9F6] border-t border-[#E7E5E0] flex items-center justify-between text-xs font-semibold text-teal-700">
                <span>View full recipe</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

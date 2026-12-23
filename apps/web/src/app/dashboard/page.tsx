"use client";

import Link from "next/link";
import {
  Camera,
  ChefHat,
  Sparkles,
  Plus,
  Package,
  Flame,
  UtensilsCrossed,
  ArrowRight,
  AlertCircle,
  Clock,
  Star,
} from "lucide-react";
import { useKitchen, type Ingredient } from "@/context/kitchen-context";

const getStatusBadge = (status: Ingredient["status"]) => {
  if (status === "critical") return "bg-red-50 text-red-700 border border-red-200/80";
  if (status === "warning") return "bg-amber-50 text-amber-700 border border-amber-200/80";
  return "bg-emerald-50 text-emerald-700 border border-emerald-200/80";
};

export default function DashboardOverviewPage() {
  const {
    inventory,
    recipes,
    handleScan,
    handleAddSampleItems,
    handleGenerateRecipe,
    setSelectedRecipe,
  } = useKitchen();

  const urgentItems = inventory.filter((i) => i.status !== "good");

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Editorial Hero Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-900 text-white p-6 sm:p-8 shadow-sm relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/15 backdrop-blur-xs px-3 py-1 rounded-full text-teal-50 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              {inventory.length} {inventory.length === 1 ? "ingredient" : "ingredients"} in your
              fridge
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
              What&apos;s cooking tonight?
            </h2>
            <p className="text-sm text-teal-100/90 leading-relaxed mb-6">
              Scan a quick photo of your fridge to log ingredients automatically, or generate a
              zero-waste recipe from what you already have.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleScan}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-teal-950 font-semibold text-sm hover:bg-teal-50 transition-colors cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                Scan Fridge
              </button>
              {inventory.length > 0 ? (
                <button
                  type="button"
                  onClick={handleGenerateRecipe}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  Generate Recipe
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleAddSampleItems}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Load Sample Items
                </button>
              )}
            </div>
          </div>

          <div className="hidden md:flex w-24 h-24 rounded-2xl bg-white/10 border border-white/15 items-center justify-center shrink-0">
            <ChefHat className="w-11 h-11 text-emerald-200" />
          </div>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/dashboard/fridge"
          className="surface-card-hover p-5 flex items-center justify-between"
        >
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-1">Total Ingredients</p>
            <p className="text-2xl font-bold text-zinc-900">{inventory.length}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
            <Package className="w-5 h-5" />
          </div>
        </Link>

        <Link
          href="/dashboard/fridge"
          className="surface-card-hover p-5 flex items-center justify-between"
        >
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-1">Expiring Soon</p>
            <p className="text-2xl font-bold text-zinc-900">{urgentItems.length}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
            <Flame className="w-5 h-5" />
          </div>
        </Link>

        <Link
          href="/dashboard/cookbook"
          className="surface-card-hover p-5 flex items-center justify-between"
        >
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-1">Saved Recipes</p>
            <p className="text-2xl font-bold text-zinc-900">{recipes.length}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <UtensilsCrossed className="w-5 h-5" />
          </div>
        </Link>
      </div>

      {/* 2-Column Bento */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Expiring Soon */}
        <div className="surface-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-zinc-900 flex items-center gap-2">
              <Flame className="w-4 h-4 text-orange-600" />
              Use These First
            </h3>
            <Link
              href="/dashboard/fridge"
              className="text-xs font-semibold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1"
            >
              View Fridge <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {urgentItems.length === 0 ? (
            <div className="py-10 text-center rounded-xl bg-[#FAF9F6] border border-dashed border-[#E7E5E0]">
              <p className="text-sm font-medium text-zinc-500">
                No expiring items right now. Everything looks fresh.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {urgentItems.slice(0, 4).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]/80"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                        item.status === "critical"
                          ? "bg-red-50 text-red-600"
                          : "bg-amber-50 text-amber-600"
                      }`}
                    >
                      {item.status === "critical" ? (
                        <AlertCircle className="w-4 h-4" />
                      ) : (
                        <Clock className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-zinc-900">{item.name}</p>
                      <p className="text-xs text-zinc-500">
                        {item.quantity} &middot; {item.category}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full font-semibold text-xs ${getStatusBadge(
                      item.status
                    )}`}
                  >
                    {item.expires}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Recipes */}
        <div className="surface-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-zinc-900 flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
              Recent Recipes
            </h3>
            <Link
              href="/dashboard/cookbook"
              className="text-xs font-semibold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1"
            >
              Open Cookbook <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recipes.length === 0 ? (
            <div className="py-10 text-center rounded-xl bg-[#FAF9F6] border border-dashed border-[#E7E5E0] px-4">
              <p className="text-sm font-medium text-zinc-500 mb-3">No recipes generated yet.</p>
              <button
                type="button"
                onClick={handleGenerateRecipe}
                className="btn-primary px-4 py-2 text-xs"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Generate First Recipe
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {recipes.slice(0, 3).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setSelectedRecipe(r)}
                  className="w-full text-left p-3.5 rounded-xl bg-[#FAF9F6] hover:bg-[#F4F3EF] border border-[#E7E5E0]/80 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-sm text-zinc-900 truncate">{r.title}</p>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {r.time} &middot; {r.difficulty}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-zinc-400 shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChefHat,
  Search,
  Camera,
  LayoutDashboard,
  Package,
  UtensilsCrossed,
  Settings,
  LogOut,
  Clock,
  Menu,
  X,
  ShoppingCart,
  Check,
  Leaf,
  MessageCircle,
} from "lucide-react";
import { KitchenProvider, useKitchen, CATEGORIES } from "@/context/kitchen-context";

const NAV_ITEMS = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Overview", exact: true },
  { href: "/dashboard/fridge", icon: Package, label: "My Fridge", exact: false },
  { href: "/dashboard/cookbook", icon: UtensilsCrossed, label: "Cookbook", exact: false },
  { href: "/dashboard/market", icon: ShoppingCart, label: "Market List", exact: false },
  { href: "/dashboard/settings", icon: Settings, label: "Settings", exact: false },
] as const;

function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Add Item modal local form state
  const [customItemName, setCustomItemName] = useState("");
  const [customItemQuantity, setCustomItemQuantity] = useState("");
  const [customItemCategory, setCustomItemCategory] = useState("Vegetables");
  const [customItemDays, setCustomItemDays] = useState("5");

  const {
    inventory,
    recipes,
    shoppingList,
    searchQuery,
    setSearchQuery,
    chefName,
    chefMessage,
    isAssistantOpen,
    setIsAssistantOpen,
    isLoading,
    loadingText,
    selectedRecipe,
    setSelectedRecipe,
    isAddModalOpen,
    setIsAddModalOpen,
    say,
    handleScan,
    handleAddIngredient,
  } = useKitchen();

  const currentNav =
    NAV_ITEMS.find((item) =>
      item.exact ? pathname === item.href : pathname.startsWith(item.href)
    ) ?? NAV_ITEMS[0];

  const initials = chefName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const submitAddItem = () => {
    if (!customItemName.trim()) return;
    handleAddIngredient({
      name: customItemName,
      quantity: customItemQuantity,
      category: customItemCategory,
      expiresInDays: parseInt(customItemDays, 10) || 5,
    });
    setCustomItemName("");
    setCustomItemQuantity("");
    setCustomItemCategory("Vegetables");
    setCustomItemDays("5");
  };

  return (
    <div className="flex h-screen bg-[#FAF9F6] text-[#18181B] overflow-hidden">
      {/* Mobile Drawer Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-40 bg-zinc-950/35 backdrop-blur-xs lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Loading Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-[#FAF9F6]/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-teal-700 text-white flex items-center justify-center shadow-lg mb-5">
              <ChefHat className="w-8 h-8 animate-pulse" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 mb-1.5">
              {loadingText}
            </h2>
            <p className="text-sm text-zinc-500">This usually takes just a few seconds.</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#E7E5E0] flex flex-col transition-transform duration-200 lg:translate-x-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-[#E7E5E0]">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-teal-700 text-white flex items-center justify-center group-hover:bg-teal-800 transition-colors">
              <ChefHat className="w-4 h-4" />
            </div>
            <span className="font-bold text-base tracking-tight">Forage</span>
          </Link>
          <button
            type="button"
            aria-label="Close navigation"
            className="lg:hidden p-1.5 rounded-lg text-zinc-500 hover:bg-stone-100 cursor-pointer"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);

            const count =
              item.href === "/dashboard/fridge"
                ? inventory.length
                : item.href === "/dashboard/cookbook"
                  ? recipes.length
                  : item.href === "/dashboard/market"
                    ? shoppingList.filter((i) => !i.checked).length
                    : null;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-teal-50 text-teal-900 font-semibold"
                    : "text-zinc-600 hover:bg-[#F4F3EF] hover:text-zinc-900"
                }`}
              >
                <span className="flex items-center gap-3">
                  <item.icon
                    className={`w-4 h-4 ${isActive ? "text-teal-700" : "text-zinc-400"}`}
                  />
                  <span>{item.label}</span>
                </span>
                {count !== null && count > 0 && (
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      isActive ? "bg-teal-700 text-white" : "bg-[#F4F3EF] text-zinc-600"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#E7E5E0] space-y-2.5">
          <button
            type="button"
            onClick={handleScan}
            className="btn-primary w-full py-2.5 text-sm"
          >
            <Camera className="w-4 h-4" />
            Scan Fridge
          </button>
          <Link
            href="/auth"
            className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-zinc-500 hover:text-zinc-900 hover:bg-[#F4F3EF] transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 flex-shrink-0 bg-white/90 backdrop-blur-md border-b border-[#E7E5E0] px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation"
              className="lg:hidden p-2 rounded-xl border border-[#E7E5E0] bg-white hover:bg-[#F4F3EF] cursor-pointer"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-4 h-4" />
            </button>
            <h1 className="text-lg font-bold tracking-tight text-zinc-900">
              {currentNav.label}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center bg-[#FAF9F6] border border-[#E7E5E0] rounded-xl px-3 py-1.5 w-60 md:w-72 focus-within:border-teal-700 focus-within:bg-white transition-all">
              <Search className="w-4 h-4 text-zinc-400 mr-2 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ingredients or recipes..."
                className="bg-transparent border-none outline-none text-sm w-full placeholder:text-zinc-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="text-zinc-400 hover:text-zinc-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <Link
              href="/dashboard/settings"
              title={chefName}
              className="w-9 h-9 rounded-full bg-teal-100 text-teal-800 border border-teal-200 flex items-center justify-center font-semibold text-xs hover:bg-teal-200/70 transition-colors"
            >
              {initials || "CH"}
            </Link>
          </div>
        </header>

        {/* Active Route Content */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 sm:py-8 pb-24">
          {children}
        </main>
      </div>

      {/* Recipe Detail Modal */}
      <AnimatePresence>
        {selectedRecipe && (
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-zinc-950/45 backdrop-blur-xs"
            onClick={() => setSelectedRecipe(null)}
          >
            <motion.div
              initial={{ y: 16, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 12, opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-[#E7E5E0] rounded-2xl shadow-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto"
            >
              <div className="px-6 py-4 border-b border-[#E7E5E0] flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-xs z-10">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-teal-50 text-teal-800 font-semibold text-xs">
                    {selectedRecipe.difficulty}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#F4F3EF] text-zinc-700 font-medium text-xs inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedRecipe.time}
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close recipe modal"
                  onClick={() => setSelectedRecipe(null)}
                  className="p-1.5 rounded-lg text-zinc-500 hover:bg-[#F4F3EF] hover:text-zinc-900 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-900 mb-3">
                  {selectedRecipe.title}
                </h2>

                {selectedRecipe.whyThisRecipe && (
                  <div className="mb-6 p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/70 flex items-start gap-2.5">
                    <Leaf className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <p className="text-sm text-emerald-950 leading-relaxed">
                      {selectedRecipe.whyThisRecipe}
                    </p>
                  </div>
                )}

                {selectedRecipe.ingredients_used.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2.5">
                      Ingredients Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedRecipe.ingredients_used.map((ing, idx) => (
                        <span
                          key={idx}
                          className="bg-[#FAF9F6] border border-[#E7E5E0] px-3 py-1 rounded-lg font-medium text-xs text-zinc-800"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3">
                    Instructions
                  </h4>
                  <ol className="space-y-2.5">
                    {selectedRecipe.instructions.map((step, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 p-3.5 bg-[#FAF9F6] border border-[#E7E5E0]/80 rounded-xl"
                      >
                        <span className="w-6 h-6 rounded-full bg-teal-700 text-white shrink-0 flex items-center justify-center font-semibold text-xs mt-0.5">
                          {idx + 1}
                        </span>
                        <p className="text-sm leading-relaxed text-zinc-800">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    say(`Marked "${selectedRecipe.title}" as cooked. Enjoy!`);
                    setSelectedRecipe(null);
                  }}
                  className="btn-primary w-full mt-6 py-3 text-sm"
                >
                  <Check className="w-4 h-4" />
                  Mark as Cooked
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Ingredient Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-zinc-950/45 backdrop-blur-xs"
            onClick={() => setIsAddModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-[#E7E5E0] rounded-2xl shadow-2xl p-6 max-w-md w-full"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-bold tracking-tight text-zinc-900">Add Ingredient</h3>
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1.5 rounded-lg text-zinc-500 hover:bg-[#F4F3EF] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-zinc-700">
                    Ingredient Name
                  </label>
                  <input
                    autoFocus
                    type="text"
                    value={customItemName}
                    onChange={(e) => setCustomItemName(e.target.value)}
                    placeholder="e.g. Baby Spinach"
                    className="input-field w-full"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-zinc-700">Quantity</label>
                    <input
                      type="text"
                      value={customItemQuantity}
                      onChange={(e) => setCustomItemQuantity(e.target.value)}
                      placeholder="e.g. 2 lbs"
                      className="input-field w-full"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-zinc-700">
                      Expires in (days)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={90}
                      value={customItemDays}
                      onChange={(e) => setCustomItemDays(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && submitAddItem()}
                      className="input-field w-full"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-zinc-700">Category</label>
                  <select
                    value={customItemCategory}
                    onChange={(e) => setCustomItemCategory(e.target.value)}
                    className="input-field w-full cursor-pointer"
                  >
                    {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="btn-secondary flex-1 py-2.5 text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={submitAddItem}
                    className="btn-primary flex-1 py-2.5 text-sm"
                  >
                    Add to Fridge
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Subtle Floating Sous-Chef Assistant */}
      <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-2.5">
        <AnimatePresence>
          {isAssistantOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.96 }}
              key={chefMessage}
              className="bg-white border border-[#E7E5E0] rounded-2xl shadow-xl shadow-stone-900/10 p-4 max-w-xs"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Chef Pappy
                </span>
                <button
                  type="button"
                  aria-label="Hide assistant message"
                  onClick={() => setIsAssistantOpen(false)}
                  className="text-zinc-400 hover:text-zinc-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">{chefMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          aria-label={isAssistantOpen ? "Minimize Chef Pappy" : "Show Chef Pappy"}
          onClick={() => setIsAssistantOpen((prev) => !prev)}
          className="w-12 h-12 rounded-full bg-teal-700 hover:bg-teal-800 text-white shadow-lg shadow-teal-900/20 flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
        >
          {isAssistantOpen ? (
            <ChefHat className="w-5 h-5" />
          ) : (
            <MessageCircle className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <KitchenProvider>
      <DashboardShell>{children}</DashboardShell>
    </KitchenProvider>
  );
}

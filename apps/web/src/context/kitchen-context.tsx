"use client";

import React, { createContext, useContext, useState, useRef } from "react";
import { useRouter } from "next/navigation";

export interface Ingredient {
  id: number;
  name: string;
  category: string;
  quantity: string;
  expires: string;
  expiresInDays: number;
  status: "critical" | "warning" | "good";
}

export interface Recipe {
  id: number;
  title: string;
  time: string;
  difficulty: string;
  whyThisRecipe?: string;
  instructions: string[];
  ingredients_used: string[];
}

export interface ShoppingItem {
  id: number;
  name: string;
  category: string;
  checked: boolean;
}

export interface PowerToggle {
  id: string;
  label: string;
  desc: string;
  active: boolean;
}

export const CATEGORIES = ["All", "Vegetables", "Fruits", "Dairy", "Meat", "Other"];

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

interface KitchenContextValue {
  inventory: Ingredient[];
  recipes: Recipe[];
  shoppingList: ShoppingItem[];
  setShoppingList: React.Dispatch<React.SetStateAction<ShoppingItem[]>>;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  chefName: string;
  setChefName: (name: string) => void;
  chefPersona: string;
  setChefPersona: (persona: string) => void;
  powers: PowerToggle[];
  setPowers: React.Dispatch<React.SetStateAction<PowerToggle[]>>;
  chefMessage: string;
  isAssistantOpen: boolean;
  setIsAssistantOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isLoading: boolean;
  loadingText: string;
  selectedRecipe: Recipe | null;
  setSelectedRecipe: (recipe: Recipe | null) => void;
  isAddModalOpen: boolean;
  setIsAddModalOpen: (open: boolean) => void;
  say: (msg: string) => void;
  handleScan: () => void;
  handleAddIngredient: (item: {
    name: string;
    quantity: string;
    category: string;
    expiresInDays: number;
  }) => void;
  handleRemoveIngredient: (id: number) => void;
  handleAddSampleItems: () => void;
  handleGenerateRecipe: () => Promise<void>;
  handleClearShoppingList: () => void;
  handleGenerateNewList: () => void;
}

const KitchenContext = createContext<KitchenContextValue | null>(null);

export function KitchenProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [inventory, setInventory] = useState<Ingredient[]>([]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("Analyzing your kitchen...");
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(true);

  const [chefName, setChefName] = useState("Alex Rivera");
  const [chefPersona, setChefPersona] = useState("Creative Zero-Waste Home Cook");
  const [powers, setPowers] = useState<PowerToggle[]>([
    {
      id: "expiry",
      label: "Expiry Priority",
      desc: "Always prioritize ingredients expiring within 48 hours.",
      active: true,
    },
    {
      id: "quick",
      label: "30-Minute Meals",
      desc: "Prefer fast weeknight recipes with minimal cleanup.",
      active: true,
    },
    {
      id: "pantry",
      label: "Assume Pantry Staples",
      desc: "Allow olive oil, salt, pepper, and basic spices in recipes.",
      active: true,
    },
  ]);

  const [chefMessage, setChefMessage] = useState(
    "Ready when you are! Scan a fridge photo or load sample items to generate your first zero-waste recipe."
  );

  const say = (msg: string) => {
    setChefMessage(msg);
    setIsAssistantOpen(true);
  };

  const handleScan = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setLoadingText("Scanning your fridge with Gemini Vision...");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(`${API_BASE_URL}/scan`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Vision failure");
      const data = await response.json();

      const newItems: Ingredient[] = (data.items || []).map(
        (
          item: {
            name: string;
            category: string;
            quantity: string;
            expires_in_days: number;
          },
          idx: number
        ) => {
          const days = Number(item.expires_in_days ?? 5);
          return {
            id: Date.now() + idx,
            name: item.name,
            category: item.category || "Other",
            quantity: item.quantity || "1",
            expiresInDays: days,
            expires: days <= 0 ? "Today" : days === 1 ? "1 day" : `${days} days`,
            status: days <= 1 ? "critical" : days <= 3 ? "warning" : "good",
          };
        }
      );

      setInventory((prev) => [...newItems, ...prev]);
      router.push("/dashboard/fridge");
      say(`Detected ${newItems.length} ingredients from your photo. Ready to cook!`);
    } catch {
      say("Couldn't reach the vision API. Make sure the FastAPI backend is running on port 8000.");
    } finally {
      setIsLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleAddIngredient = ({
    name,
    quantity,
    category,
    expiresInDays,
  }: {
    name: string;
    quantity: string;
    category: string;
    expiresInDays: number;
  }) => {
    const days = Math.max(0, expiresInDays);
    const newItem: Ingredient = {
      id: Date.now(),
      name: name.trim(),
      category,
      quantity: quantity.trim() || "1 unit",
      expiresInDays: days,
      expires: days === 0 ? "Today" : days === 1 ? "1 day" : `${days} days`,
      status: days <= 1 ? "critical" : days <= 3 ? "warning" : "good",
    };
    setInventory((prev) => [newItem, ...prev]);
    say(`Added ${newItem.quantity} of ${newItem.name} to your fridge.`);
    setIsAddModalOpen(false);
  };

  const handleRemoveIngredient = (id: number) => {
    setInventory((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddSampleItems = () => {
    const samples: Ingredient[] = [
      {
        id: Date.now() + 1,
        name: "Baby Spinach",
        category: "Vegetables",
        quantity: "1 bag",
        expiresInDays: 1,
        expires: "1 day",
        status: "critical",
      },
      {
        id: Date.now() + 2,
        name: "Cherry Tomatoes",
        category: "Vegetables",
        quantity: "1 pint",
        expiresInDays: 2,
        expires: "2 days",
        status: "warning",
      },
      {
        id: Date.now() + 3,
        name: "Farm Eggs",
        category: "Dairy",
        quantity: "6 pcs",
        expiresInDays: 6,
        expires: "6 days",
        status: "good",
      },
    ];
    setInventory((prev) => [...samples, ...prev]);
    say("Loaded 3 sample ingredients. Click 'Generate Recipe' to test the AI chef!");
  };

  const handleGenerateRecipe = async () => {
    if (inventory.length === 0) {
      say("Your fridge is empty. Scan a photo or add ingredients first.");
      return;
    }

    setIsLoading(true);
    setLoadingText("Chef Pappy is crafting your zero-waste recipe...");

    try {
      const backendInventory = inventory.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        category: item.category,
        expires_in_days: item.expiresInDays,
      }));

      const activePowers = powers
        .filter((p) => p.active)
        .map((p) => p.label)
        .join(", ");

      const response = await fetch(`${API_BASE_URL}/generate-recipe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inventory: backendInventory,
          preferences: `${chefPersona}. Priorities: ${activePowers || "None"}`,
        }),
      });

      if (!response.ok) throw new Error("Recipe generation failed");
      const data = await response.json();

      const newRecipe: Recipe = {
        id: Date.now(),
        title: data.title,
        time: data.time_estimate || "20 mins",
        difficulty: data.difficulty || "Easy",
        whyThisRecipe: data.why_this_recipe,
        instructions: data.instructions || [],
        ingredients_used: data.ingredients_used || [],
      };

      setRecipes((prev) => [newRecipe, ...prev]);
      router.push("/dashboard/cookbook");
      setSelectedRecipe(newRecipe);
      say(`Created "${newRecipe.title}" tailored to your fridge.`);
    } catch {
      say("Recipe generation failed. Verify the backend is running and GEMINI_API_KEY is configured.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearShoppingList = () => {
    setShoppingList([]);
    say("Market list cleared.");
  };

  const handleGenerateNewList = () => {
    const listItems: ShoppingItem[] = [
      { id: Date.now() + 1, name: "Extra-Virgin Olive Oil", category: "Pantry", checked: false },
      { id: Date.now() + 2, name: "Fresh Garlic", category: "Vegetables", checked: false },
      { id: Date.now() + 3, name: "Greek Yogurt", category: "Dairy", checked: false },
      { id: Date.now() + 4, name: "Fresh Lemons", category: "Fruits", checked: false },
    ];
    setShoppingList(listItems);
    say("Added kitchen essentials to your Market List.");
  };

  return (
    <KitchenContext.Provider
      value={{
        inventory,
        recipes,
        shoppingList,
        setShoppingList,
        searchQuery,
        setSearchQuery,
        chefName,
        setChefName,
        chefPersona,
        setChefPersona,
        powers,
        setPowers,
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
        handleRemoveIngredient,
        handleAddSampleItems,
        handleGenerateRecipe,
        handleClearShoppingList,
        handleGenerateNewList,
      }}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        className="hidden"
        accept="image/*"
      />
      {children}
    </KitchenContext.Provider>
  );
}

export function useKitchen() {
  const ctx = useContext(KitchenContext);
  if (!ctx) {
    throw new Error("useKitchen must be used within a KitchenProvider");
  }
  return ctx;
}

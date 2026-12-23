"use client";

import { Check } from "lucide-react";
import { useKitchen } from "@/context/kitchen-context";

export default function SettingsPage() {
  const { chefName, setChefName, chefPersona, setChefPersona, powers, setPowers, say } =
    useKitchen();

  const togglePower = (id: string) => {
    setPowers((prev) => prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p)));
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900">Settings</h2>
        <p className="text-sm text-zinc-500">
          Customize your chef profile and how AI generates recipes for your kitchen.
        </p>
      </div>

      <div className="surface-card p-6">
        <h3 className="text-base font-bold text-zinc-900 mb-4 pb-3 border-b border-[#E7E5E0]">
          Chef Profile
        </h3>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-zinc-700">Display Name</label>
            <input
              type="text"
              value={chefName}
              onChange={(e) => setChefName(e.target.value)}
              className="input-field w-full"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-zinc-700">
              Cooking Style &amp; Persona
            </label>
            <select
              value={chefPersona}
              onChange={(e) => setChefPersona(e.target.value)}
              className="input-field w-full cursor-pointer"
            >
              <option value="Creative Zero-Waste Home Cook">Creative Zero-Waste Home Cook</option>
              <option value="High-Protein Fitness Chef">High-Protein Fitness Chef</option>
              <option value="Quick 15-Minute Student Meals">Quick 15-Minute Student Meals</option>
              <option value="Comfort Food & Cozy Dinners">Comfort Food &amp; Cozy Dinners</option>
            </select>
          </div>
        </div>
      </div>

      <div className="surface-card p-6">
        <h3 className="text-base font-bold text-zinc-900 mb-4 pb-3 border-b border-[#E7E5E0]">
          Recipe Preferences
        </h3>
        <div className="space-y-3">
          {powers.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => togglePower(opt.id)}
              className="w-full text-left flex items-center justify-between gap-4 p-4 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]/80 hover:border-[#D6D3CD] transition-colors cursor-pointer"
            >
              <div>
                <p className="font-semibold text-sm text-zinc-900">{opt.label}</p>
                <p className="text-xs text-zinc-500 mt-0.5">{opt.desc}</p>
              </div>
              <div
                className={`w-11 h-6 rounded-full relative transition-colors shrink-0 ${
                  opt.active ? "bg-teal-700" : "bg-zinc-300"
                }`}
              >
                <div
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-xs transition-all ${
                    opt.active ? "left-5.5" : "left-0.5"
                  }`}
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => say("Preferences saved. They'll apply to your next generated recipe.")}
          className="btn-primary px-5 py-2.5 text-sm"
        >
          <Check className="w-4 h-4" />
          Save Preferences
        </button>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";

function getMealRecommendation(input) {
  const hours = parseFloat(input.duration) || 0;
  const isNight = input.timeOfDay === "night";
  const isHot = ["tropical", "middle_east", "africa"].includes(input.destination);
  const isVeg = input.diet === "vegetarian";
  const isVegan = input.diet === "vegan";
  const isGF = input.diet === "gluten_free";
  const isHalal = input.diet === "halal";

  let base;

  if (isNight) {
    base = {
      meal: "Sleep-Friendly Night Meal",
      description: "Designed to aid rest and reduce in-flight fatigue",
      items: isVeg
        ? ["Warm lentil soup", "Soft bread roll", "Chamomile herbal tea", "Banana (natural melatonin)"]
        : ["Light turkey wrap (tryptophan-rich)", "Warm miso soup", "Chamomile herbal tea", "Dark cherry compote"],
      hydration: "Chamomile tea + still water",
      reason: "Night flights need low-sugar, tryptophan-rich foods that support natural sleep cycles.",
      emoji: "🌙",
      tag: "Night Flight",
    };
  } else if (hours < 3) {
    base = {
      meal: "Light Snack Meal",
      description: "Quick, refreshing and easy to digest for short hops",
      items: isVeg
        ? ["Fresh fruit cup", "Greek yogurt", "Granola bar", "Sparkling water"]
        : ["Smoked salmon bites", "Fresh fruit cup", "Whole-grain crackers", "Sparkling water"],
      hydration: "Sparkling water + citrus juice",
      reason: "Short flights under 3h call for light, low-bloat snacks that don't cause discomfort on landing.",
      emoji: "🥗",
      tag: "Short-Haul",
    };
  } else if (hours <= 6) {
    base = {
      meal: "Balanced Main Meal",
      description: "Balanced carbs, proteins and micronutrients for medium flights",
      items: isHalal
        ? ["Halal chicken pasta", "Cucumber salad", "Whole grain roll", "Orange juice"]
        : isVeg
        ? ["Pasta primavera", "Mixed green salad", "Whole grain roll", "Apple juice"]
        : ["Chicken pasta with vegetables", "Mixed green salad", "Whole grain roll", "Orange juice"],
      hydration: "Still water + fruit juice",
      reason: "Medium-haul flights benefit from balanced macros to maintain energy and avoid mid-flight slump.",
      emoji: "🍝",
      tag: "Medium-Haul",
    };
  } else {
    base = {
      meal: "High-Protein Long-Haul Meal",
      description: "Protein-rich with extra hydration for long-distance flights",
      items: isVegan
        ? ["Chickpea & rice bowl", "Steamed broccoli", "Avocado toast", "Coconut water", "Dried fruit mix"]
        : isVeg
        ? ["Tofu & quinoa bowl", "Roasted vegetables", "Hummus & pita", "Electrolyte drink", "Mixed nuts pack"]
        : ["Grilled chicken & brown rice", "Steamed vegetables", "Whole grain bread", "Electrolyte sports drink", "Protein bar"],
      hydration: "Electrolyte drink + 2x still water",
      reason: "Long-haul flights cause dehydration and muscle fatigue — high protein + hydration combat this.",
      emoji: "🍗",
      tag: "Long-Haul",
    };
  }

  if (isHot && !isNight) {
    base.items.push("Extra coconut water bottle");
    base.hydration = "Coconut water + electrolyte drink";
    base.reason += " Hot destination weather demands extra hydration preparation.";
  }

  if (isGF) {
    base.items = base.items.map((item) =>
      item.replace(/pasta/gi, "GF pasta").replace(/roll/gi, "GF roll").replace(/bread/gi, "GF bread").replace(/pita/gi, "rice crackers")
    );
  }

  return base;
}

const DEST_OPTIONS = [
  { value: "europe", label: "🇪🇺 Europe" },
  { value: "middle_east", label: "🌍 Middle East" },
  { value: "tropical", label: "🌴 Tropical (SE Asia / Caribbean)" },
  { value: "north_america", label: "🇺🇸 North America" },
  { value: "africa", label: "☀️ Africa" },
  { value: "east_asia", label: "🏯 East Asia" },
];

const DIET_OPTIONS = [
  { value: "standard", label: "🍽️ Standard" },
  { value: "vegetarian", label: "🥦 Vegetarian" },
  { value: "vegan", label: "🌱 Vegan" },
  { value: "halal", label: "☪️ Halal" },
  { value: "gluten_free", label: "🌾 Gluten-Free" },
];

export default function AirFoodApp() {
  const [form, setForm] = useState({
    duration: "5",
    timeOfDay: "day",
    destination: "europe",
    diet: "standard",
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setResult(null);
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setResult(getMealRecommendation(form));
      setLoading(false);
    }, 700);
  };

  return (
    <div className="min-h-screen bg-[#0A1628] text-white font-sans">
      <header className="border-b border-[#1A3060] bg-[#061020]">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">✈️</span>
            <div>
              <h1 className="text-xl font-black tracking-wide">
                AIR FOOD <span className="text-amber-400">INNOVATION</span>
              </h1>
              <p className="text-xs text-slate-400">Smart AI Meal Recommendation System</p>
            </div>
          </div>
          <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">PoC v1.0</span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Input Panel */}
          <div className="bg-[#0D1F3C] rounded-2xl border border-[#1A3060] p-6 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-amber-400 mb-1">Flight Details</h2>
              <p className="text-xs text-slate-400">Enter your flight parameters to get an AI-optimized meal recommendation</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">⏱️ Flight Duration</label>
              <div className="flex items-center gap-4">
                <input
                  type="range" min="0.5" max="16" step="0.5"
                  value={form.duration}
                  onChange={(e) => handleChange("duration", e.target.value)}
                  className="flex-1 accent-blue-500"
                />
                <span className="bg-blue-600 text-white font-bold text-sm px-3 py-1 rounded-full min-w-[60px] text-center">
                  {form.duration}h
                </span>
              </div>
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>0.5h</span><span>8h</span><span>16h</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">🕐 Departure Time</label>
              <div className="grid grid-cols-2 gap-2">
                {[{ value: "day", label: "☀️ Day Flight" }, { value: "night", label: "🌙 Night Flight" }].map((opt) => (
                  <button key={opt.value} onClick={() => handleChange("timeOfDay", opt.value)}
                    className={`py-2 px-3 rounded-xl text-sm font-semibold border transition-all ${form.timeOfDay === opt.value ? "bg-blue-600 border-blue-500 text-white" : "bg-[#1A3060] border-[#243B6E] text-slate-400 hover:border-blue-500"}`}>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">📍 Destination Region</label>
              <select value={form.destination} onChange={(e) => handleChange("destination", e.target.value)}
                className="w-full bg-[#1A3060] border border-[#243B6E] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500">
                {DEST_OPTIONS.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">🥗 Dietary Preference</label>
              <div className="grid grid-cols-2 gap-2">
                {DIET_OPTIONS.map((opt) => (
                  <button key={opt.value} onClick={() => handleChange("diet", opt.value)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${form.diet === opt.value ? "bg-amber-500 border-amber-400 text-[#0A1628]" : "bg-[#1A3060] border-[#243B6E] text-slate-400 hover:border-amber-400"}`}>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleSubmit} disabled={loading}
              className="w-full py-3 rounded-xl font-black text-[#0A1628] bg-amber-400 hover:bg-amber-300 transition-all text-sm tracking-wide disabled:opacity-60 flex items-center justify-center gap-2">
              {loading ? <><span className="animate-spin inline-block">⚙️</span> Analyzing flight data...</> : <>🤖 Get AI Meal Recommendation</>}
            </button>
          </div>

          {/* Result Panel */}
          <div className="space-y-4">
            {!result && !loading && (
              <div className="bg-[#0D1F3C] rounded-2xl border border-dashed border-[#1A3060] p-10 text-center h-full flex flex-col items-center justify-center gap-4">
                <span className="text-6xl">🍽️</span>
                <p className="text-slate-400 text-sm">Configure your flight and click the button to get your AI meal recommendation</p>
              </div>
            )}

            {loading && (
              <div className="bg-[#0D1F3C] rounded-2xl border border-[#1A3060] p-10 text-center h-full flex flex-col items-center justify-center gap-4">
                <span className="text-5xl animate-bounce">🧠</span>
                <p className="text-blue-400 font-semibold">AI Engine processing...</p>
                <p className="text-xs text-slate-500">Analyzing altitude, destination climate & dietary profile</p>
              </div>
            )}

            {result && !loading && (
              <div className="bg-[#0D1F3C] rounded-2xl border border-[#1A3060] overflow-hidden">
                <div className="bg-gradient-to-r from-blue-700 to-blue-900 px-6 py-4 flex items-center gap-3">
                  <span className="text-4xl">{result.emoji}</span>
                  <div>
                    <span className="bg-amber-400 text-[#0A1628] text-xs font-bold px-2 py-0.5 rounded-full">{result.tag}</span>
                    <h3 className="text-lg font-black text-white mt-1">{result.meal}</h3>
                    <p className="text-blue-200 text-xs">{result.description}</p>
                  </div>
                </div>

                <div className="p-6 space-y-5">
                  <div>
                    <p className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-3">🍽️ Recommended Items</p>
                    <ul className="space-y-2">
                      {result.items.map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm text-slate-200">
                          <span className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#1A3060] rounded-xl px-4 py-3 flex items-center gap-3">
                    <span className="text-2xl">💧</span>
                    <div>
                      <p className="text-xs font-bold text-blue-300 uppercase tracking-wider">Hydration Plan</p>
                      <p className="text-sm text-white">{result.hydration}</p>
                    </div>
                  </div>

                  <div className="bg-[#142D5A] rounded-xl px-4 py-3 border-l-4 border-amber-400">
                    <p className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">🧠 AI Reasoning</p>
                    <p className="text-xs text-slate-300 leading-relaxed">{result.reason}</p>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: "Duration", value: `${form.duration}h` },
                      { label: "Departure", value: form.timeOfDay === "night" ? "🌙 Night" : "☀️ Day" },
                      { label: "Diet", value: DIET_OPTIONS.find((d) => d.value === form.diet)?.label.split(" ")[1] || "Standard" },
                    ].map((stat) => (
                      <div key={stat.label} className="bg-[#0A1628] rounded-xl p-2 text-center">
                        <p className="text-xs text-slate-500">{stat.label}</p>
                        <p className="text-sm font-bold text-white">{stat.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-lg font-bold text-slate-300 mb-4 text-center">How the AI Logic Works</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { cond: "< 3h flight", result: "Light snack meal", cls: "bg-blue-900/50 border-blue-600" },
              { cond: "3–6h flight", result: "Balanced main meal", cls: "bg-amber-900/50 border-amber-600" },
              { cond: "> 6h flight", result: "High-protein + hydration", cls: "bg-emerald-900/50 border-emerald-600" },
              { cond: "Night flight", result: "Sleep-friendly meal", cls: "bg-purple-900/50 border-purple-600" },
            ].map((rule) => (
              <div key={rule.cond} className={`${rule.cls} border rounded-xl p-3 text-center`}>
                <p className="text-xs font-black text-slate-200 font-mono">IF {rule.cond}</p>
                <div className="text-slate-400 text-xs my-1">↓</div>
                <p className="text-xs text-white">{rule.result}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-[#1A3060] mt-12 py-4 text-center text-xs text-slate-600">
        Air Food Innovation · Smart AI Meal Recommendation System · PoC 2025
      </footer>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { RECIPES, Recipe } from "@/lib/recipes";
import { getAssetPath } from "@/lib/assets";
import Icon from "@/components/Icon";
import styles from "./recetas.module.css";

interface Ingredient {
  id: string;
  name: string;
  quantity: string;
  unit: string;
  expiry: string;
}

type RecipePreferences = {
  maxCookingTime?: number;
  favoriteCategories?: string[];
};

export default function Recetas() {
  const [pantryIngredients, setPantryIngredients] = useState<string[]>([]);
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([]);
  const [allRecipes, setAllRecipes] = useState<Recipe[]>([]);
  const [filterMode, setFilterMode] = useState<"available" | "all" | "quick">("available");
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [userProfile, setUserProfile] = useState<{ preferences?: RecipePreferences } | null>(null);
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("easylife_ingredients");
    const pantry: Ingredient[] = saved ? JSON.parse(saved) : [];
    const names = pantry.map(i => i.name.toLowerCase().trim());
    setPantryIngredients(names);

    const savedProfile = localStorage.getItem("easylife_profile");
    if (savedProfile) setUserProfile(JSON.parse(savedProfile));

    const premiumStatus = localStorage.getItem("easylife_premium");
    setIsPremium(premiumStatus === "true");

    const sorted = [...RECIPES].sort((a, b) => {
      const aMatch = a.requiredIngredients.filter(ri => names.some(n => n.includes(ri) || ri.includes(n))).length;
      const bMatch = b.requiredIngredients.filter(ri => names.some(n => n.includes(ri) || ri.includes(n))).length;
      return bMatch - aMatch;
    });
    setAllRecipes(sorted);
  }, []);

  useEffect(() => {
    let result = [...allRecipes];
    
    // Apply user preferences if available
    const preferences = userProfile?.preferences;
    if (preferences) {
      // Filter by max cooking time
      const { maxCookingTime, favoriteCategories } = preferences;
      if (maxCookingTime) {
        result = result.filter(r => r.timeMinutes <= maxCookingTime);
      }
      
      // Prioritize favorite categories
      if (favoriteCategories?.length) {
        result = result.sort((a, b) => {
          const aFav = favoriteCategories.includes(a.category) ? 1 : 0;
          const bFav = favoriteCategories.includes(b.category) ? 1 : 0;
          return bFav - aFav;
        });
      }
    }
    
    if (filterMode === "available") {
      result = result.filter(r =>
        r.requiredIngredients.some(ri =>
          pantryIngredients.some(n => n.includes(ri) || ri.includes(n))
        )
      );
    } else if (filterMode === "quick") {
      result = result.filter(r => r.timeMinutes <= 20);
    }
    
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(r =>
        r.name.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      );
    }
    setFilteredRecipes(result);
  }, [filterMode, allRecipes, pantryIngredients, searchQuery, userProfile]);

  const getMatchCount = (recipe: Recipe) => {
    return recipe.requiredIngredients.filter(ri =>
      pantryIngredients.some(n => n.includes(ri) || ri.includes(n))
    ).length;
  };

  const getMatchPercent = (recipe: Recipe) => {
    const total = recipe.requiredIngredients.length;
    const match = getMatchCount(recipe);
    return total === 0 ? 100 : Math.round((match / total) * 100);
  };

  const isFavoriteCategory = (recipe: Recipe) => {
    return userProfile?.preferences?.favoriteCategories?.includes(recipe.category);
  };

  const addMissingToCart = (recipe: Recipe) => {
    const missing = recipe.requiredIngredients.filter(
      ri => !pantryIngredients.some(n => n.includes(ri) || ri.includes(n))
    );
    if (missing.length === 0) {
      alert("¡Ya tienes todos los ingredientes necesarios!");
      return;
    }
    const saved = localStorage.getItem("easylife_shopping_list");
    const existing: { id: string; name: string; checked: boolean; fromRecipe?: string }[] = saved ? JSON.parse(saved) : [];
    const newItems = missing
      .filter(m => !existing.some(e => e.name.toLowerCase() === m))
      .map(m => ({ id: Date.now().toString() + Math.random(), name: m, checked: false, fromRecipe: recipe.name }));
    localStorage.setItem("easylife_shopping_list", JSON.stringify([...existing, ...newItems]));
    alert(`✅ Se agregaron ${newItems.length} ingrediente(s) a tu lista de compras.`);
  };

  const markAsCooked = (recipe: Recipe) => {
    // Estimate costs (simplified calculation)
    const estimatedCookingCost = recipe.timeMinutes * 0.5; // S/0.50 per minute of cooking
    const estimatedDeliveryCost = estimatedCookingCost * 2.5; // Delivery is ~2.5x more expensive
    
    const cookedRecipe = {
      id: Date.now().toString(),
      recipeId: recipe.id,
      recipeName: recipe.name,
      date: new Date().toISOString().split("T")[0],
      estimatedCost: estimatedCookingCost,
      estimatedDeliveryCost: estimatedDeliveryCost
    };
    
    const saved = localStorage.getItem("easylife_cooked_recipes");
    const existing = saved ? JSON.parse(saved) : [];
    localStorage.setItem("easylife_cooked_recipes", JSON.stringify([...existing, cookedRecipe]));
    
    const savings = estimatedDeliveryCost - estimatedCookingCost;
    alert(`✅ ¡Receta cocinada! Ahorraste aproximadamente S/ ${savings.toFixed(2)} comparado con pedir delivery.`);
  };

  if (selectedRecipe) {
    const matchPct = getMatchPercent(selectedRecipe);
    const missing = selectedRecipe.requiredIngredients.filter(
      ri => !pantryIngredients.some(n => n.includes(ri) || ri.includes(n))
    );
    return (
      <div>
        <button className={styles.backBtn} onClick={() => setSelectedRecipe(null)}>
          ← Volver a recetas
        </button>
        <article>
          <div className={styles.detailHeader}>
            <h1>{selectedRecipe.name}</h1>
            <p className={styles.detailDesc}>{selectedRecipe.description}</p>
          </div>
          <Image
            className={styles.detailPhoto}
            src={getAssetPath(`/recetas/${selectedRecipe.id}.webp`)}
            alt={selectedRecipe.name}
            width={720}
            height={480}
            loading="eager"
          />
          <div className={styles.detailMeta}>
            <span>{selectedRecipe.timeMinutes} min</span>
            <span>{selectedRecipe.servings} porciones</span>
            <span>{selectedRecipe.difficulty}</span>
          </div>

          <div className={styles.matchBanner} style={{ "--pct": `${matchPct}%` } as React.CSSProperties}>
            <div className={styles.matchBar}><div className={styles.matchFill} /></div>
            <p>{matchPct}% de ingredientes disponibles</p>
          </div>

          {missing.length > 0 && (
            <div className={styles.missingBox}>
              <p>Faltan: <strong>{missing.join(", ")}</strong></p>
              <button className={styles.cartBtn} onClick={() => addMissingToCart(selectedRecipe)}>
                Agregar a la lista de compras
              </button>
            </div>
          )}

          <button className={styles.cookBtn} onClick={() => markAsCooked(selectedRecipe)}>
            Marcar como cocinada
          </button>

          <h3>Ingredientes principales</h3>
          <ul className={styles.ingList}>
            {selectedRecipe.requiredIngredients.map(ri => {
              const have = pantryIngredients.some(n => n.includes(ri) || ri.includes(n));
              return (
                <li key={ri} className={have ? styles.ingHave : styles.ingMissing}>
                  {ri} <span>{have ? "En despensa" : "Falta"}</span>
                </li>
              );
            })}
          </ul>

          <h3>Pasos</h3>
          <ol className={styles.stepsList}>
            {selectedRecipe.steps.map((step, i) => (
              <li key={i} className={styles.step}>{step}</li>
            ))}
          </ol>

          {selectedRecipe.tips && (
            <div className={styles.tipBox}>
              <p><strong>Consejo:</strong> {selectedRecipe.tips}</p>
            </div>
          )}
        </article>
      </div>
    );
  }

  return (
    <div>
      <header className={styles.header}>
        <h1>Recetas</h1>
        <p className={styles.subtitle}>Encuentra qué cocinar con tu despensa.</p>
      </header>

      <div className={styles.searchField}>
        <Icon name="search" size={20} />
        <input type="search" placeholder="Buscar receta" aria-label="Buscar receta"
          value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
      </div>

      <div className={styles.filters} aria-label="Filtros de recetas" role="group">
        <button type="button" aria-pressed={filterMode === "available"}
          onClick={() => setFilterMode("available")}>Con mi despensa</button>
        <button type="button" aria-pressed={filterMode === "quick"}
          onClick={() => setFilterMode("quick")}>Hasta 20 min</button>
        <button type="button" aria-pressed={filterMode === "all"}
          onClick={() => setFilterMode("all")}>Todas</button>
      </div>

      {filteredRecipes.length === 0 ? (
        <div className={styles.emptyState}>
          <h2>No hay recetas que coincidan</h2>
          <p>Prueba con otra búsqueda o revisa los filtros.</p>
        </div>
      ) : (
        <ul className={styles.recipesList}>
          {filteredRecipes.map(recipe => {
            const match = getMatchCount(recipe);
            const locked = recipe.premium && !isPremium;
            return (
              <li key={recipe.id}>
                <button type="button" className={styles.recipeRow} onClick={event => {
                  if (locked) {
                    alert("Esta receta es exclusiva de Premium. Puedes activar el plan desde tu perfil.");
                    return;
                  }
                  setSelectedRecipe(recipe);
                  event.currentTarget.closest("main")?.scrollTo(0, 0);
                }}>
                  <Image
                    className={styles.recipePhoto}
                    src={getAssetPath(`/recetas/${recipe.id}-thumb.webp`)}
                    alt=""
                    width={160}
                    height={160}
                  />
                  <span className={styles.recipeInfo}>
                    <span className={styles.recipeName}>{recipe.name}</span>
                    <span className={styles.recipeMeta}>
                      {recipe.timeMinutes} min · {recipe.difficulty} · {recipe.servings} {recipe.servings === 1 ? "porción" : "porciones"}
                    </span>
                    <span className={styles.recipeMatch}>
                      {match} de {recipe.requiredIngredients.length} ingredientes en casa
                    </span>
                    {recipe.premium && <span className={styles.recipeLabel}>Premium</span>}
                    {!recipe.premium && isFavoriteCategory(recipe) && <span className={styles.recipeLabel}>Favorita</span>}
                  </span>
                  <Icon name="chevron" size={18} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

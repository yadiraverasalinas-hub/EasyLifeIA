"use client";

import { useState, useEffect } from "react";
import Icon from "@/components/Icon";
import styles from "./pantry.module.css";

interface Ingredient {
  id: string;
  name: string;
  quantity: string;
  unit: string;
  expiry: string;
}

function getExpiryStatus(expiry: string): "expired" | "soon" | "ok" | "none" {
  if (!expiry) return "none";
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const exp = new Date(expiry + "T00:00:00");
  const diffDays = Math.ceil((exp.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return "expired";
  if (diffDays <= 3) return "soon";
  return "ok";
}

export default function Pantry() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState("Unidad");
  const [expiry, setExpiry] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("easylife_ingredients");
    if (saved) {
      setIngredients(JSON.parse(saved));
    } else {
      const mockData = [
        { id: "1", name: "Tomate", quantity: "3", unit: "Unidades", expiry: "2026-07-06" },
        { id: "2", name: "Huevos", quantity: "6", unit: "Unidades", expiry: "2026-07-10" },
        { id: "3", name: "Arroz", quantity: "1", unit: "Kg", expiry: "2026-12-10" },
        { id: "4", name: "Leche", quantity: "1", unit: "L", expiry: "2026-07-07" },
      ];
      setIngredients(mockData);
      localStorage.setItem("easylife_ingredients", JSON.stringify(mockData));
    }
  }, []);

  const save = (updated: Ingredient[]) => {
    setIngredients(updated);
    localStorage.setItem("easylife_ingredients", JSON.stringify(updated));
  };

  const handleAddIngredient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !quantity) return;
    const newIngredient: Ingredient = { id: Date.now().toString(), name: name.trim(), quantity, unit, expiry };
    save([...ingredients, newIngredient]);
    setName(""); setQuantity(""); setUnit("Unidad"); setExpiry("");
    setIsAdding(false);
  };

  const handleEditIngredient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !quantity || !editingId) return;
    const updatedIngredients = ingredients.map(i => 
      i.id === editingId ? { ...i, name: name.trim(), quantity, unit, expiry } : i
    );
    save(updatedIngredients);
    setName(""); setQuantity(""); setUnit("Unidad"); setExpiry("");
    setIsEditing(false);
    setEditingId(null);
  };

  const startEdit = (ing: Ingredient) => {
    setName(ing.name);
    setQuantity(ing.quantity);
    setUnit(ing.unit);
    setExpiry(ing.expiry);
    setEditingId(ing.id);
    setIsEditing(true);
    setIsAdding(false);
  };

  const cancelEdit = () => {
    setName(""); setQuantity(""); setUnit("Unidad"); setExpiry("");
    setIsEditing(false);
    setEditingId(null);
  };

  const removeIngredient = (id: string) => save(ingredients.filter(i => i.id !== id));

  const filtered = ingredients.filter(i =>
    i.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  // Group by expiry alerts
  const expiredItems = filtered.filter(i => getExpiryStatus(i.expiry) === "expired");
  const soonItems = filtered.filter(i => getExpiryStatus(i.expiry) === "soon");
  const okItems = filtered.filter(i => !["expired", "soon"].includes(getExpiryStatus(i.expiry)));

  const groups = [
    { title: "Por vencer", items: soonItems },
    { title: "Vencidos", items: expiredItems },
    { title: "Disponibles", items: okItems },
  ];
  const formOpen = isAdding || isEditing;

  return (
    <div>
      <header className={styles.header}>
        <div>
          <h1>Mi despensa</h1>
          <p className={styles.subtitle}>
            {ingredients.length} {ingredients.length === 1 ? "ingrediente" : "ingredientes"} en casa
          </p>
        </div>
        <button className={formOpen ? styles.cancelBtn : styles.addBtn} type="button"
          aria-expanded={formOpen} onClick={() => {
            if (isEditing) {
              cancelEdit();
            } else {
              setIsAdding(!isAdding);
            }
          }}>
          <Icon name={formOpen ? "close" : "plus"} size={18} />
          {formOpen ? "Cancelar" : "Agregar"}
        </button>
      </header>

      {formOpen && (
        <form className={styles.addForm} onSubmit={isEditing ? handleEditIngredient : handleAddIngredient}>
          <h2>{isEditing ? "Editar ingrediente" : "Nuevo ingrediente"}</h2>
          <label className={styles.inputGroup}>
            Nombre
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Ej. pollo" required autoFocus />
          </label>
          <div className={styles.inputRow}>
            <label className={styles.inputGroup}>
              Cantidad
              <input type="number" min="0.1" step="any" value={quantity} onChange={e => setQuantity(e.target.value)} placeholder="Ej. 1" required />
            </label>
            <label className={styles.inputGroup}>
              Unidad
              <select value={unit} onChange={e => setUnit(e.target.value)}>
                <option>Unidad</option><option>Unidades</option><option>Kg</option><option>g</option><option>L</option><option>ml</option>
              </select>
            </label>
          </div>
          <label className={styles.inputGroup}>
            Vencimiento (opcional)
            <input type="date" value={expiry} onChange={e => setExpiry(e.target.value)} />
          </label>
          <button type="submit" className={styles.saveBtn}>
            {isEditing ? "Guardar cambios" : "Guardar ingrediente"}
          </button>
        </form>
      )}

      {!formOpen && ingredients.length > 0 && (
        <div className={styles.searchField}>
          <Icon name="search" size={20} />
          <input type="search" placeholder="Buscar ingrediente" aria-label="Buscar ingrediente"
            value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
        </div>
      )}

      {!formOpen && !searchQuery && (expiredItems.length > 0 || soonItems.length > 0) && (
        <div className={styles.alertBanner}>
          <Icon name="alert" size={20} />
          <p>
            <strong>Revisa los vencimientos</strong>
            <span>
              {[
                soonItems.length > 0 && `${soonItems.length} por vencer`,
                expiredItems.length > 0 && `${expiredItems.length} ${expiredItems.length === 1 ? "vencido" : "vencidos"}`,
              ].filter(Boolean).join(" · ")}
            </span>
          </p>
        </div>
      )}

      {filtered.length === 0 ? (
        !formOpen && <div className={styles.emptyState}>
          <h2>{searchQuery ? "No hay coincidencias" : "Tu despensa está vacía"}</h2>
          <p>{searchQuery ? "Prueba con otro nombre." : "Agrega lo que tienes en casa para llevar el registro."}</p>
        </div>
      ) : (
        <div className={styles.listContainer}>
          {groups.filter(group => group.items.length > 0).map(group => (
            <section key={group.title} className={styles.groupSection}>
              <h2>{group.title} <span>{group.items.length}</span></h2>
              <ul>
                {group.items.map(ing => {
                  const status = getExpiryStatus(ing.expiry);
                  const date = ing.expiry && new Date(ing.expiry + "T00:00:00").toLocaleDateString("es-PE", {
                    day: "numeric", month: "short", year: "numeric",
                  });

                  return (
                    <li key={ing.id} className={styles.ingredientRow}>
                      <span className={styles.ingredientInitial} data-status={status} aria-hidden="true">
                        {ing.name.trim().charAt(0).toLocaleUpperCase("es")}
                      </span>
                      <div className={styles.ingInfo}>
                        <strong>{ing.name}</strong>
                        <p>
                          {ing.quantity} {ing.unit}
                          {date && <>
                            <span aria-hidden="true"> · </span>
                            <span data-status={status}>{status === "expired" ? "Venció el" : "Vence el"} {date}</span>
                          </>}
                        </p>
                      </div>
                      <div className={styles.cardActions}>
                        <button type="button" onClick={() => startEdit(ing)} aria-label={`Editar ${ing.name}`}>
                          <Icon name="edit" size={19} />
                        </button>
                        <button type="button" onClick={() => removeIngredient(ing.id)} aria-label={`Eliminar ${ing.name}`}>
                          <Icon name="trash" size={19} />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

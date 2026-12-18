"use client";

import { useState, useEffect } from "react";
import Icon from "@/components/Icon";
import styles from "./compras.module.css";

interface ShoppingItem {
  id: string;
  name: string;
  checked: boolean;
  fromRecipe?: string;
  quantity?: string;
  unit?: string;
  category?: string;
  priority?: "low" | "medium" | "high";
  price?: number;
}

export default function Compras() {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [newItem, setNewItem] = useState("");
  const [newQty, setNewQty] = useState("");
  const [newUnit, setNewUnit] = useState("Unidad");
  const [newCategory, setNewCategory] = useState("");
  const [newPriority, setNewPriority] = useState<"low" | "medium" | "high">("medium");
  const [newPrice, setNewPrice] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isPremium, setIsPremium] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [priceModal, setPriceModal] = useState<{ item: ShoppingItem; inputVal: string } | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("easylife_shopping_list");
    if (saved) {
      setItems(JSON.parse(saved));
    }
    const premiumStatus = localStorage.getItem("easylife_premium");
    setIsPremium(premiumStatus === "true");
  }, []);

  const saveItems = (updated: ShoppingItem[]) => {
    setItems(updated);
    localStorage.setItem("easylife_shopping_list", JSON.stringify(updated));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    const item: ShoppingItem = {
      id: Date.now().toString(),
      name: newItem.trim(),
      quantity: newQty.trim(),
      unit: newUnit,
      category: newCategory.trim(),
      priority: newPriority,
      checked: false,
      price: newPrice.trim() ? parseFloat(newPrice) : undefined,
    };
    saveItems([...items, item]);
    setNewItem("");
    setNewQty("");
    setNewUnit("Unidad");
    setNewCategory("");
    setNewPriority("medium");
    setNewPrice("");
    setIsAdding(false);
  };

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.trim() || !editingId) return;
    const updatedItems = items.map(i =>
      i.id === editingId ? { 
        ...i, 
        name: newItem.trim(), 
        quantity: newQty.trim(), 
        unit: newUnit, 
        category: newCategory.trim(), 
        priority: newPriority,
        price: newPrice.trim() ? parseFloat(newPrice) : undefined
      } : i
    );
    saveItems(updatedItems);
    setNewItem("");
    setNewQty("");
    setNewUnit("Unidad");
    setNewCategory("");
    setNewPriority("medium");
    setNewPrice("");
    setIsEditing(false);
    setEditingId(null);
  };

  const startEdit = (item: ShoppingItem) => {
    setNewItem(item.name);
    setNewQty(item.quantity || "");
    setNewUnit(item.unit || "Unidad");
    setNewCategory(item.category || "");
    setNewPriority(item.priority || "medium");
    setNewPrice(item.price !== undefined ? String(item.price) : "");
    setEditingId(item.id);
    setIsEditing(true);
    setIsAdding(false);
  };

  const cancelEdit = () => {
    setNewItem("");
    setNewQty("");
    setNewUnit("Unidad");
    setNewCategory("");
    setNewPriority("medium");
    setNewPrice("");
    setIsEditing(false);
    setEditingId(null);
  };

  const registerExpenseFromItem = (item: ShoppingItem, priceOverride?: number) => {
    const savedExpenses = localStorage.getItem("easylife_expenses");
    const expensesList = savedExpenses ? JSON.parse(savedExpenses) : [];
    
    const price = priceOverride ?? item.price ?? 0;
    const category = item.category || "Otros";
    const validCategories = ["Carnes", "Verduras", "Lácteos", "Granos", "Bebidas", "Snacks", "Limpieza", "Otros"];
    const matchedCategory = validCategories.find(c => c.toLowerCase() === category.toLowerCase()) || "Otros";
    
    if (price > 0) {
      const newExpense = {
        id: Date.now().toString() + Math.random(),
        description: `${item.name} (Lista de Compras)`,
        amount: price,
        category: matchedCategory,
        date: new Date().toISOString().split("T")[0],
      };
      localStorage.setItem("easylife_expenses", JSON.stringify([newExpense, ...expensesList]));
    }
  };

  const toggleItem = (id: string) => {
    const item = items.find(i => i.id === id);
    if (!item) return;
    const nextChecked = !item.checked;
    if (nextChecked && !item.price) {
      // Show inline price modal instead of native prompt
      setPriceModal({ item, inputVal: "" });
      // Mark as checked immediately, expense will be registered from modal
      const updated = items.map(i => i.id === id ? { ...i, checked: true } : i);
      saveItems(updated);
    } else {
      if (nextChecked) registerExpenseFromItem(item);
      const updated = items.map(i => i.id === id ? { ...i, checked: nextChecked } : i);
      saveItems(updated);
    }
  };

  const removeItem = (id: string) => {
    saveItems(items.filter(i => i.id !== id));
  };

  const clearChecked = () => {
    saveItems(items.filter(i => !i.checked));
  };

  const shareToWhatsApp = () => {
    if (!isPremium) {
      setShowPremiumModal(true);
      return;
    }

    const pendingItems = items.filter(i => !i.checked);
    if (pendingItems.length === 0) {
      alert("No hay items pendientes para compartir.");
      return;
    }

    const message = `🛒 *Lista de Compras - EasyLife AI*\n\n${pendingItems.map(item => {
      let text = `• ${item.name}`;
      if (item.quantity) text += ` (${item.quantity}`;
      if (item.unit) text += ` ${item.unit})`;
      if (item.category) text += ` [${item.category}]`;
      if (item.priority === "high") text += " 🔴";
      else if (item.priority === "medium") text += " 🟡";
      return text;
    }).join("\n")}\n\n_Generado con EasyLife AI_`;

    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  // Move checked to pantry
  const moveToPantry = () => {
    const checkedItems = items.filter(i => i.checked);
    if (checkedItems.length === 0) return;

    const saved = localStorage.getItem("easylife_ingredients");
    const pantry: { id: string; name: string; quantity: string; unit: string; expiry: string }[] = saved ? JSON.parse(saved) : [];

    const todayStr = new Date().toISOString().split("T")[0];
    const newPantryItems = checkedItems.map(item => ({
      id: Date.now().toString() + Math.random(),
      name: item.name.charAt(0).toUpperCase() + item.name.slice(1),
      quantity: item.quantity || "1",
      unit: item.unit || "Unidad",
      expiry: todayStr,
    }));

    localStorage.setItem("easylife_ingredients", JSON.stringify([...pantry, ...newPantryItems]));
    saveItems(items.filter(i => !i.checked));
    alert(`✅ ${newPantryItems.length} ítem(s) movidos a tu despensa.`);
  };

  const pending = items.filter(i => !i.checked);
  const checked = items.filter(i => i.checked);

  return (
    <div>
      <header className={styles.header}>
        <div>
          <h1>Lista de compras</h1>
          <p className={styles.subtitle}>{pending.length} por comprar · {checked.length} comprados</p>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.shareBtn} onClick={shareToWhatsApp} aria-label="Compartir por WhatsApp">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </button>
          <button className={styles.addBtn} onClick={() => {
            if (isEditing) {
              cancelEdit();
            } else {
              setIsAdding(!isAdding);
            }
          }}>
            {isEditing || isAdding ? "Cancelar" : "Añadir"}
          </button>
        </div>
      </header>

      {(isAdding || isEditing) && (
        <form className={`glass-panel ${styles.addForm}`} onSubmit={isEditing ? handleEdit : handleAdd}>
          <div className={styles.formRow}>
            <input
              type="text"
              placeholder="Nombre" aria-label="Nombre del producto"
              value={newItem}
              onChange={e => setNewItem(e.target.value)}
              className={styles.addInput}
              required
              autoFocus
            />
            <input
              type="text"
              placeholder="Cantidad" aria-label="Cantidad"
              value={newQty}
              onChange={e => setNewQty(e.target.value)}
              className={styles.addQtyInput}
            />
          </div>
          <div className={styles.formRow}>
            <select
              aria-label="Unidad" value={newUnit}
              onChange={e => setNewUnit(e.target.value)}
              className={styles.addSelect}
            >
              <option value="Unidad">Unidad</option>
              <option value="Kg">Kg</option>
              <option value="g">g</option>
              <option value="L">L</option>
              <option value="ml">ml</option>
              <option value="Paquete">Paquete</option>
              <option value="Caja">Caja</option>
              <option value="Botella">Botella</option>
            </select>
            <input
              type="text"
              placeholder="Categoría" aria-label="Categoría (opcional)"
              value={newCategory}
              onChange={e => setNewCategory(e.target.value)}
              className={styles.addInput}
            />
          </div>
          <div className={styles.formRow}>
            <input
              type="number"
              step="0.01"
              placeholder="Precio (S/)" aria-label="Precio en soles (opcional)"
              value={newPrice}
              onChange={e => setNewPrice(e.target.value)}
              className={styles.addInput}
            />
            <select
              aria-label="Prioridad" value={newPriority}
              onChange={e => setNewPriority(e.target.value as "low" | "medium" | "high")}
              className={styles.addSelect}
            >
              <option value="low">Prioridad baja</option>
              <option value="medium">Prioridad media</option>
              <option value="high">Prioridad alta</option>
            </select>
          </div>
          <div className={styles.formRow} style={{ justifyContent: "flex-end", marginTop: "0.5rem" }}>
            <button type="submit" className={styles.saveBtn} style={{ width: "100%" }}>
              {isEditing ? "Guardar cambios" : "Añadir producto"}
            </button>
          </div>
        </form>
      )}

      {items.length === 0 ? (
        <div className={styles.emptyState}>
          <p>Tu lista de compras está vacía.</p>
          <p style={{ fontSize: "0.85rem" }}>Añade un producto o envía ingredientes desde una receta.</p>
        </div>
      ) : (
        <>
          {/* Pending items */}
          {pending.length > 0 && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Por comprar</h3>
              <div className={styles.list}>
                {pending.map(item => (
                  <div key={item.id} className={`glass-panel ${styles.itemCard} ${styles["priority_" + item.priority]}`}>
                    <button className={styles.checkbox} onClick={() => toggleItem(item.id)} aria-pressed={item.checked} aria-label={"Marcar como comprado: " + item.name}>
                      <div className={styles.checkboxCircle} />
                    </button>
                    <div className={styles.itemInfo}>
                      <span className={styles.itemName}>{item.name}</span>
                      <div className={styles.itemDetails}>
                        {item.quantity && <span className={styles.itemQty}>{item.quantity} {item.unit}</span>}
                        {item.category && <span className={styles.itemCategory}>{item.category}</span>}
                        {item.price !== undefined && item.price > 0 && (
                          <span className={styles.itemPrice}>S/ {item.price.toFixed(2)}</span>
                        )}
                        {item.fromRecipe && (
                          <span className={styles.itemRecipe}>Para: {item.fromRecipe}</span>
                        )}
                      </div>
                    </div>
                    <div className={styles.cardActions}>
                      <button className={styles.editBtn} onClick={() => startEdit(item)} aria-label={"Editar " + item.name}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                        </svg>
                      </button>
                      <button className={styles.deleteBtn} onClick={() => removeItem(item.id)} aria-label={"Eliminar " + item.name}><Icon name="trash" size={18} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Checked items */}
          {checked.length > 0 && (
            <div className={styles.section}>
              <div className={styles.sectionHeader}>
                <h3 className={styles.sectionTitle}>Comprados</h3>
                <div className={styles.actionBtns}>
                  <button className={styles.actionBtn} onClick={moveToPantry}>
                    Mover a despensa
                  </button>
                  <button className={`${styles.actionBtn} ${styles.clearBtn}`} onClick={clearChecked}>
                    Limpiar
                  </button>
                </div>
              </div>
              <div className={styles.list}>
                {checked.map(item => (
                  <div key={item.id} className={`glass-panel ${styles.itemCard}`}>
                    <button className={`${styles.checkbox} ${styles.checkboxDone}`} onClick={() => toggleItem(item.id)} aria-pressed={item.checked} aria-label={"Marcar como comprado: " + item.name}>
                      <div className={styles.checkboxCircleFill}>✓</div>
                    </button>
                    <div className={styles.itemInfo}>
                      <span className={`${styles.itemName} ${styles.strikethrough}`}>{item.name}</span>
                      <div className={styles.itemDetails}>
                        {item.quantity && <span className={styles.itemQty}>{item.quantity} {item.unit}</span>}
                        {item.category && <span className={styles.itemCategory}>{item.category}</span>}
                        {item.price !== undefined && item.price > 0 && (
                          <span className={styles.itemPrice}>S/ {item.price.toFixed(2)}</span>
                        )}
                      </div>
                    </div>
                    <div className={styles.cardActions}>
                      <button className={styles.editBtn} onClick={() => startEdit(item)} aria-label={"Editar " + item.name}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                        </svg>
                      </button>
                      <button className={styles.deleteBtn} onClick={() => removeItem(item.id)} aria-label={"Eliminar " + item.name}><Icon name="trash" size={18} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* Premium Modal */}
      {showPremiumModal && (
        <div className={styles.modalOverlay} onClick={() => setShowPremiumModal(false)}>
          <div className={`glass-panel ${styles.premiumModal}`} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3>Compartir por WhatsApp</h3>
              <button onClick={() => setShowPremiumModal(false)}>✕</button>
            </div>
            <div className={styles.modalContent}>
              <p>Compartir tu lista de compras por WhatsApp es una funcionalidad premium.</p>
              <ul className={styles.premiumFeatures}>
                <li>Compartir lista por WhatsApp</li>
                <li>Recomendaciones de IA avanzadas</li>
                <li>Reportes nutricionales detallados</li>
                <li>Sin anuncios</li>
              </ul>
              <button className={styles.upgradeBtn} onClick={() => {
                localStorage.setItem("easylife_premium", "true");
                setIsPremium(true);
                setShowPremiumModal(false);
              }}>
                Activar Premium (Demo)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Inline Price Modal — replaces native prompt() */}
      {priceModal && (
        <div className={styles.modalOverlay} onClick={() => setPriceModal(null)}>
          <div className={`glass-panel ${styles.premiumModal}`} style={{ maxWidth: 320 }} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3>Registrar gasto</h3>
              <button onClick={() => setPriceModal(null)}>✕</button>
            </div>
            <div className={styles.modalContent}>
              <p style={{ marginBottom: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                ¿Cuánto costó <strong style={{ color: 'var(--text)' }}>{priceModal.item.name}</strong>?
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <span style={{ fontWeight: 700, color: 'var(--secondary)' }}>S/</span>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={priceModal.inputVal}
                  onChange={e => setPriceModal({ ...priceModal, inputVal: e.target.value })}
                  autoFocus
                  style={{
                    flex: 1, padding: '0.6rem 0.75rem', border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-sm)', fontSize: '1.1rem', fontWeight: 600,
                    background: 'var(--background)', color: 'var(--text)'
                  }}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      const price = parseFloat(priceModal.inputVal) || 0;
                      registerExpenseFromItem(priceModal.item, price);
                      setPriceModal(null);
                    }
                  }}
                />
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={() => setPriceModal(null)}
                  style={{ flex: 1, padding: '0.65rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer' }}
                >
                  Omitir
                </button>
                <button
                  className={styles.upgradeBtn}
                  style={{ flex: 2 }}
                  onClick={() => {
                    const price = parseFloat(priceModal.inputVal) || 0;
                    registerExpenseFromItem(priceModal.item, price);
                    setPriceModal(null);
                  }}
                >
                  Registrar gasto
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { RECIPES } from "@/lib/recipes";
import AppLogo from "@/components/AppLogo";
import Icon, { type IconName } from "@/components/Icon";
import styles from "./dashboard.module.css";

interface Ingredient {
  id: string;
  name: string;
  quantity: string;
  unit: string;
  expiry: string;
}

const navItems: { href: string; label: string; icon: IconName }[] = [
  { href: "/dashboard", label: "Despensa", icon: "pantry" },
  { href: "/dashboard/recetas", label: "Recetas", icon: "recipes" },
  { href: "/dashboard/planificacion", label: "Semana", icon: "calendar" },
  { href: "/dashboard/compras", label: "Compras", icon: "cart" },
];

const moreItems: typeof navItems = [
  { href: "/dashboard/presupuesto", label: "Presupuesto", icon: "wallet" },
  { href: "/dashboard/perfil", label: "Perfil", icon: "user" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [panel, setPanel] = useState<"alerts" | "chat" | "more" | null>(null);
  const showNotifications = panel === "alerts";
  const showChat = panel === "chat";
  const showMore = panel === "more";
  const chatRef = useRef<HTMLDialogElement>(null);
  const [expiringIngredients, setExpiringIngredients] = useState<Ingredient[]>([]);

  const [chatMessages, setChatMessages] = useState<{ sender: "user" | "bot"; text: string }[]>([
    { sender: "bot", text: "Puedo consultar tu despensa, sugerirte recetas o mostrar cuánto queda de tu presupuesto." }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  const suggestions = [
    "¿Qué puedo cocinar?",
    "Ver mi despensa",
    "Consultar presupuesto",
    "Analizar mis recetas",
  ];

  useEffect(() => {
    if (showChat) {
      const container = document.getElementById("chatHistoryContainer");
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
    }
  }, [chatMessages, showChat]);

  useEffect(() => {
    const premiumStatus = localStorage.getItem("easylife_premium");
    setIsPremium(premiumStatus === "true");
  }, []);

  const handleSendChatMessage = (text: string) => {
    if (!text.trim() || isTyping) return;
    const userMsg = text.trim();

    // Add user message
    const updatedMessages = [...chatMessages, { sender: "user" as const, text: userMsg }];
    setChatMessages(updatedMessages);
    setChatInput("");
    setIsTyping(true);

    // Simulate bot typing
    setTimeout(() => {
      let replyText = "Lo siento, no entendí tu consulta. Prueba preguntándome sobre tus ingredientes, recetas recomendadas o tu presupuesto.";
      const query = userMsg.toLowerCase();

      // Read local storage data
      const savedIngredients = localStorage.getItem("easylife_ingredients");
      const ingredientsList: Ingredient[] = savedIngredients ? JSON.parse(savedIngredients) : [];
      const pantryNames = ingredientsList.map((i) => i.name.toLowerCase());
      const savedExpenses = localStorage.getItem("easylife_expenses");
      const expensesList: { amount: number }[] = savedExpenses ? JSON.parse(savedExpenses) : [];
      const savedBudget = localStorage.getItem("easylife_budget");
      const budgetAmount = savedBudget ? Number(savedBudget) : 500;

      // Simple keywords matching
      if (query.includes("hola") || query.includes("buenos") || query.includes("tardes") || query.includes("noches") || query.includes("ayuda")) {
        replyText = "¡Hola! Estoy listo para ayudarte a organizar tus comidas, despensa y presupuesto. ¿Qué deseas hacer hoy?";
      }
      else if (query.includes("despensa") || query.includes("ingredientes") || query.includes("tengo en casa")) {
        if (ingredientsList.length === 0) {
          replyText = "Tu despensa está vacía en este momento. Puedes ir a la sección 'Despensa' para registrar lo que tienes en casa.";
        } else {
          const names = ingredientsList.map((i) => `${i.name} (${i.quantity} ${i.unit})`).join(", ");
          replyText = `En tu despensa tienes:\n${names}.`;
        }
      }
      else if (query.includes("cocinar") || (query.includes("receta") && !query.includes("analiza")) || query.includes("recomienda") || query.includes("comer") || query.includes("plato")) {
        const matchingRecipes = RECIPES.filter(recipe => {
          return recipe.requiredIngredients.some(req => pantryNames.includes(req));
        });

        if (matchingRecipes.length > 0) {
          const recList = matchingRecipes.slice(0, 3).map(r => `• ${r.name} (${r.timeMinutes} min - ${r.difficulty})`).join("\n");
          replyText = `Basándome en lo que tienes en la despensa, te recomiendo estas recetas:\n\n${recList}\n\n¿Quieres ver los pasos de alguna en la pestaña Recetas?`;
        } else {
          const randomRecipes = RECIPES.slice(0, 3).map(r => `• ${r.name} (${r.timeMinutes} min)`).join("\n");
          replyText = `No encontré recetas que coincidan exactamente con tus ingredientes actuales, pero aquí tienes algunas opciones rápidas:\n\n${randomRecipes}`;
        }
      }
      else if (query.includes("analiza") || query.includes("resultado") || query.includes("resultados") || query.includes("rendimiento") || query.includes("sugerir")) {
        const availableRecipes = RECIPES.filter(recipe =>
          recipe.requiredIngredients.every(req => pantryNames.includes(req))
        );
        const premiumAvailable = availableRecipes.filter(r => r.premium).length;
        const avgTime = availableRecipes.length
          ? Math.round(availableRecipes.reduce((sum, r) => sum + r.timeMinutes, 0) / availableRecipes.length)
          : 0;
        const categoriesCount = availableRecipes.reduce((acc: Record<string, number>, recipe) => {
          acc[recipe.category] = (acc[recipe.category] || 0) + 1;
          return acc;
        }, {});
        const bestCategoryEntry = Object.entries(categoriesCount).sort((a, b) => b[1] - a[1])[0];
        const bestCategoryLabel = bestCategoryEntry ? `${bestCategoryEntry[0]} (${bestCategoryEntry[1]})` : "Ninguna aún";

        replyText = `Analizando tu despensa...\n• Recetas listas para cocinar: ${availableRecipes.length}\n• Premium disponibles: ${premiumAvailable}\n• Tiempo promedio estimado: ${avgTime || "?"} min\n• Categoría más frecuente: ${bestCategoryLabel}\n\nTe recomiendo priorizar recetas con ingredientes que ya tienes y aprovechar las recetas premium cuando quieras más variedad.`;
      }
      else if (query.includes("premium") || query.includes("plan premium") || query.includes("suscripción") || query.includes("beneficios")) {
        if (isPremium) {
          replyText = "¡Ya eres Premium! Disfruta de recetas exclusivas, análisis más inteligentes y acceso prioritario en el asistente.";
        } else {
          replyText = "EasyLife Premium te ofrece recetas exclusivas, sugerencias más inteligentes y un asistente que te ayuda a ahorrar tiempo y dinero. Activa Premium desde tu perfil para acceder a todo esto.";
        }
      }
      else if (query.includes("presupuesto") || query.includes("gasto") || query.includes("ahorro") || query.includes("dinero") || query.includes("soles") || query.includes("finanzas")) {
        const totalSpent = expensesList.reduce((sum, e) => sum + e.amount, 0);
        const remaining = budgetAmount - totalSpent;
        replyText = `Estado de tu presupuesto\n• Presupuesto mensual: S/ ${budgetAmount.toFixed(2)}\n• Gastado hasta ahora: S/ ${totalSpent.toFixed(2)}\n• Disponible: S/ ${remaining.toFixed(2)}`;
        if (remaining < 0) {
          replyText += "\n\n¡Has excedido tu presupuesto mensual! Te sugiero cocinar más en casa para ahorrar.";
        } else if (remaining < budgetAmount * 0.2) {
          replyText += "\n\nTe queda menos del 20% de tu presupuesto. ¡Ten cuidado con tus compras!";
        }
      }
      else if (query.includes("gracias") || query.includes("gracia") || query.includes("buenisimo") || query.includes("genial")) {
        replyText = "¡De nada! Estoy aquí para hacer tu vida más fácil y saludable.";
      }

      setChatMessages(prev => [...prev, { sender: "bot", text: replyText }]);
      setIsTyping(false);
    }, 1000);
  };

  useEffect(() => {
    const saved = localStorage.getItem("easylife_ingredients");
    if (saved) {
      const ingredients: Ingredient[] = JSON.parse(saved);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const expiring = ingredients.filter(ing => {
        if (!ing.expiry) return false;
        const exp = new Date(ing.expiry + "T00:00:00");
        const diffDays = Math.ceil((exp.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        return diffDays <= 3 && diffDays >= 0;
      });

      setExpiringIngredients(expiring);
    }
  }, [pathname, showNotifications]);

  useEffect(() => {
    const dialog = chatRef.current;
    if (showChat && !dialog?.open) dialog?.showModal();
    if (!showChat && dialog?.open) dialog.close();
  }, [showChat]);

  const togglePanel = (next: NonNullable<typeof panel>) => {
    setPanel(panel === next ? null : next);
  };

  return (
    <div className={styles.dashboardContainer}>
      <header className={styles.dashboardHeader}>
        <Link href="/dashboard" onClick={() => setPanel(null)}><AppLogo /></Link>
        <div className={styles.headerActions}>
          <button className={styles.assistantButton} type="button" aria-haspopup="dialog"
            onClick={() => togglePanel("chat")}>
            <Icon name="chat" size={19} />
            <span>Asistente</span>
          </button>
          <div className={styles.notificationContainer} onKeyDown={event => {
            if (event.key === "Escape") setPanel(null);
          }}>
            <button className={styles.iconButton} type="button"
              aria-label={expiringIngredients.length ? `Alertas de vencimiento, ${expiringIngredients.length} pendientes` : "Alertas de vencimiento"}
              aria-expanded={showNotifications} onClick={() => togglePanel("alerts")}>
              <Icon name="bell" size={21} />
              {expiringIngredients.length > 0 && <span className={styles.notificationBadge} aria-hidden="true" />}
            </button>

            {showNotifications && (
              <section className={styles.notificationDropdown} aria-label="Alertas de vencimiento">
                <h2>Próximos vencimientos</h2>
                {expiringIngredients.length === 0 ? (
                  <p>No hay ingredientes por vencer en los próximos 3 días.</p>
                ) : (
                  <ul className={styles.notificationList}>
                    {expiringIngredients.map(ing => (
                      <li key={ing.id}>
                        <strong>{ing.name}</strong>
                        <span>{new Date(ing.expiry + "T00:00:00").toLocaleDateString("es-PE", { day: "numeric", month: "short" })}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <Link href="/dashboard" className={styles.panelLink} onClick={() => setPanel(null)}>
                  Ver despensa <Icon name="chevron" size={16} />
                </Link>
              </section>
            )}
          </div>
        </div>
      </header>

      <main className={styles.mainContent} key={pathname}>{children}</main>

      <nav className={styles.bottomNav} aria-label="Navegación principal" onKeyDown={event => {
        if (event.key === "Escape") setPanel(null);
      }}>
        {navItems.map(item => (
          <Link key={item.href} href={item.href} className={styles.navItem}
            aria-current={pathname === item.href ? "page" : undefined} onClick={() => setPanel(null)}>
            <Icon name={item.icon} />
            <span>{item.label}</span>
          </Link>
        ))}

        <button type="button" className={styles.navItem} aria-expanded={showMore}
          data-current={moreItems.some(item => item.href === pathname) || undefined}
          onClick={() => togglePanel("more")}>
          <Icon name="more" />
          <span>Más</span>
        </button>
        {showMore && (
          <ul className={styles.morePanel}>
            {moreItems.map(item => (
              <li key={item.href}>
                <Link href={item.href} className={styles.panelLink}
                  aria-current={pathname === item.href ? "page" : undefined} onClick={() => setPanel(null)}>
                  <Icon name={item.icon} size={20} />
                  <span>{item.label}</span>
                  <Icon name="chevron" size={16} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>

      <dialog className={styles.chatbotDrawer} ref={chatRef} aria-labelledby="assistant-title"
        onClose={() => setPanel(current => current === "chat" ? null : current)}>
        <div className={styles.chatbotHeader}>
          <div>
            <h2 id="assistant-title">Asistente</h2>
            {isPremium && <p>Premium</p>}
          </div>
          <button type="button" className={styles.iconButton} aria-label="Cerrar asistente" onClick={() => setPanel(null)}>
            <Icon name="close" />
          </button>
        </div>

        <div className={styles.chatHistory} id="chatHistoryContainer" role="log" aria-label="Conversación">
          {chatMessages.map((msg, idx) => (
            <p key={idx} className={msg.sender === "user" ? styles.msgUser : styles.msgBot}>{msg.text}</p>
          ))}
          {isTyping && <p className={styles.msgBot}>Buscando respuesta…</p>}
        </div>

        <div className={styles.suggestionsRow}>
          {suggestions.map(suggestion => (
            <button key={suggestion} type="button" disabled={isTyping}
              className={styles.suggestionBtn} onClick={() => handleSendChatMessage(suggestion)}>
              {suggestion}
            </button>
          ))}
        </div>

        <form className={styles.chatInputRow} onSubmit={event => {
          event.preventDefault();
          handleSendChatMessage(chatInput);
        }}>
          <input type="text" placeholder="Escribe tu consulta" aria-label="Consulta para el asistente"
            value={chatInput} onChange={event => setChatInput(event.target.value)} />
          <button type="submit" aria-label="Enviar consulta" disabled={!chatInput.trim() || isTyping}>
            <Icon name="send" size={20} />
          </button>
        </form>
      </dialog>
    </div>
  );
}

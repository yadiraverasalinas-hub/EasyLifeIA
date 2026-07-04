"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { RECIPES } from "@/lib/recipes";
import AppLogo from "@/components/AppLogo";
import styles from "./dashboard.module.css";

interface Ingredient {
  id: string;
  name: string;
  quantity: string;
  unit: string;
  expiry: string;
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [showNotifications, setShowNotifications] = useState(false);
  const [expiringIngredients, setExpiringIngredients] = useState<Ingredient[]>([]);

  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ sender: "user" | "bot"; text: string; isPremium?: boolean }[]>([
    { sender: "bot", text: "¡Hola! Soy tu asistente de EasyLife AI. 🤖 ¿En qué te puedo ayudar hoy?", isPremium: true }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  const suggestions = [
    "¿Qué cocinar hoy? 🍳",
    "Ver mi despensa 📦",
    "¿Cómo va mi presupuesto? 💰",
    "Recomendaciones inteligentes 🧠",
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
    if (!text.trim()) return;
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
      const ingredientsList = savedIngredients ? JSON.parse(savedIngredients) : [];
      const pantryNames = ingredientsList.map((i: any) => i.name.toLowerCase());
      const savedExpenses = localStorage.getItem("easylife_expenses");
      const expensesList = savedExpenses ? JSON.parse(savedExpenses) : [];
      const savedBudget = localStorage.getItem("easylife_budget");
      const budgetAmount = savedBudget ? Number(savedBudget) : 500;

      // Simple keywords matching
      if (query.includes("hola") || query.includes("buenos") || query.includes("tardes") || query.includes("noches") || query.includes("ayuda")) {
        replyText = "¡Hola! Estoy listo para ayudarte a organizar tus comidas, despensa y presupuesto. ¿Qué deseas hacer hoy? 😊";
      } 
      else if (query.includes("despensa") || query.includes("ingredientes") || query.includes("tengo en casa") || query.includes("mi despensa")) {
        if (ingredientsList.length === 0) {
          replyText = "Tu despensa está vacía en este momento. Puedes ir a la sección 'Despensa' para registrar lo que tienes en casa.";
        } else {
          const names = ingredientsList.map((i: any) => `${i.name} (${i.quantity} ${i.unit})`).join(", ");
          replyText = `En tu despensa tienes:\n${names}.`;
        }
      } 
      else if (query.includes("cocinar") || query.includes("receta") || query.includes("recomienda") || query.includes("comer") || query.includes("plato")) {
        const matchingRecipes = RECIPES.filter(recipe => {
          const pantryNames = ingredientsList.map((i: any) => i.name.toLowerCase());
          return recipe.requiredIngredients.some(req => pantryNames.includes(req));
        });

        if (matchingRecipes.length > 0) {
          const recList = matchingRecipes.slice(0, 3).map(r => `• ${r.emoji} **${r.name}** (${r.timeMinutes} min - ${r.difficulty})`).join("\n");
          replyText = `Basándome en lo que tienes en la despensa, te recomiendo estas recetas:\n\n${recList}\n\n¿Quieres ver los pasos de alguna en la pestaña Recetas?`;
        } else {
          const randomRecipes = RECIPES.slice(0, 3).map(r => `• ${r.emoji} **${r.name}** (${r.timeMinutes} min)`).join("\n");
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
          replyText = "¡Ya eres Premium! Disfruta de recetas exclusivas, análisis más inteligentes y acceso prioritario en el asistente. 😊";
        } else {
          replyText = "EasyLife Premium te ofrece recetas exclusivas, sugerencias más inteligentes y un asistente que te ayuda a ahorrar tiempo y dinero. Activa Premium desde tu perfil para acceder a todo esto.";
        }
      }
      else if (query.includes("presupuesto") || query.includes("gasto") || query.includes("ahorro") || query.includes("dinero") || query.includes("soles") || query.includes("finanzas")) {
        const totalSpent = expensesList.reduce((sum: number, e: any) => sum + e.amount, 0);
        const remaining = budgetAmount - totalSpent;
        replyText = `📊 **Estado de tu presupuesto:**\n• Presupuesto mensual: S/ ${budgetAmount.toFixed(2)}\n• Gastado hasta ahora: S/ ${totalSpent.toFixed(2)}\n• Disponible: S/ ${remaining.toFixed(2)}`;
        if (remaining < 0) {
          replyText += "\n\n⚠️ ¡Has excedido tu presupuesto mensual! Te sugiero cocinar más en casa para ahorrar.";
        } else if (remaining < budgetAmount * 0.2) {
          replyText += "\n\n⚠️ Te queda menos del 20% de tu presupuesto. ¡Ten cuidado con tus compras!";
        } else {
          replyText += "\n\nSolución inteligente: Sigue comprando solo lo necesario y regístralo aquí.";
        }
      }
      else if (query.includes("gracias") || query.includes("gracia") || query.includes("buenisimo") || query.includes("genial")) {
        replyText = "¡De nada! Estoy aquí para hacer tu vida más fácil y saludable. 🥣✨";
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
  }, [pathname]); // Refresh on route change

  const navItems = [
    {
      href: "/dashboard",
      label: "Despensa",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
        </svg>
      ),
    },
    {
      href: "/dashboard/recetas",
      label: "Recetas",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.06 22.99h1.66c.84 0 1.53-.64 1.63-1.46L23 5.05h-5V1h-1.97v4.05h-4.97l.3 2.34c1.71.47 3.31 1.32 4.27 2.26 1.44 1.42 2.43 2.89 2.43 5.29v8.05zM1 21.99V21h15.03v.99c0 .55-.45 1-1.01 1H2.01c-.56 0-1.01-.45-1.01-1zm15.03-7c0-8-15.03-8-15.03 0h15.03zM1.02 17h15v2h-15z"/>
        </svg>
      ),
    },
    {
      href: "/dashboard/planificacion",
      label: "Planificación",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
        </svg>
      ),
    },
    {
      href: "/dashboard/compras",
      label: "Compras",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96C5 16.1 5.9 17 7 17h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63H19c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 23.37 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
        </svg>
      ),
    },
    {
      href: "/dashboard/presupuesto",
      label: "Presupuesto",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>
        </svg>
      ),
    },
    {
      href: "/dashboard/perfil",
      label: "Perfil",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
        </svg>
      ),
    },
  ];

  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.statusBarBanner} />
      <header className={styles.dashboardHeader}>
        <div className={styles.logoContainer}>
          <AppLogo className={styles.logoImage} width={120} height={48} />
        </div>

        {/* Notification Bell — moved to header */}
        <div className={styles.notificationContainer}>
          <button
            className={styles.notificationBell}
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style={{ color: 'rgba(255,255,255,0.9)' }}>
              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"/>
            </svg>
            {expiringIngredients.length > 0 && (
              <span className={styles.notificationBadge}>{expiringIngredients.length}</span>
            )}
          </button>

          {showNotifications && (
            <div className={styles.notificationDropdown}>
              <div className={styles.notificationHeader}>
                <h4>Alertas de Vencimiento</h4>
                <button onClick={() => setShowNotifications(false)}>✕</button>
              </div>
              {expiringIngredients.length === 0 ? (
                <div className={styles.notificationEmpty}>
                  <p>✅ No hay ingredientes por vencer</p>
                </div>
              ) : (
                <div className={styles.notificationList}>
                  {expiringIngredients.map(ing => {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    const exp = new Date(ing.expiry + "T00:00:00");
                    const diffDays = Math.ceil((exp.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
                    const isExpired = diffDays < 0;
                    
                    return (
                      <div key={ing.id} className={styles.notificationItem}>
                        <span className={styles.notificationIcon}>{isExpired ? "⛔" : "⚠️"}</span>
                        <div className={styles.notificationContent}>
                          <span className={styles.notificationTitle}>{ing.name}</span>
                          <span className={styles.notificationDate}>
                            {isExpired 
                              ? `Venció el ${exp.toLocaleDateString()}`
                              : diffDays === 0 
                                ? "Vence hoy" 
                                : `Vence en ${diffDays} día(s)`
                            }
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              <Link href="/dashboard" className={styles.notificationLink} onClick={() => setShowNotifications(false)}>
                Ver despensa →
              </Link>
            </div>
          )}
        </div>
      </header>
      <main className={styles.mainContent}>
        {children}
      </main>

      <nav className={styles.bottomNav}>
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`${styles.navItem} ${pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href)) ? styles.active : ""}`}
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Floating Chatbot Widget */}
      <button
        className={`${styles.chatbotBadge} ${isPremium ? styles.premiumBadge : ""}`}
        onClick={() => setShowChat(!showChat)}
        title="Asistente de IA"
      >
        <span className={styles.chatbotIcon}>🤖</span>
        {isPremium && <span className={styles.premiumStar}>⭐</span>}
        <span className={styles.chatbotPulse} />
      </button>

      {/* Chatbot Drawer */}
      {showChat && (
        <div className={`glass-panel ${styles.chatbotDrawer}`}>
          <div className={styles.chatbotHeader}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ fontSize: "1.25rem" }}>🤖</span>
              <div style={{ textAlign: "left" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                  <h4 style={{ margin: 0, fontSize: "0.95rem" }}>EasyLife AI Assistant</h4>
                  {isPremium && <span className={styles.premiumBadgeSmall}>⭐ Premium</span>}
                </div>
                <span className={styles.onlineStatus}>
                  <span className={styles.statusDot} />
                  Online
                </span>
              </div>
            </div>
            <button className={styles.closeChatBtn} onClick={() => setShowChat(false)}>✕</button>
          </div>
          
          <div className={styles.chatHistory} id="chatHistoryContainer">
            {chatMessages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`${styles.chatMessage} ${msg.sender === "user" ? styles.msgUser : styles.msgBot}`}
              >
                {msg.text.split("\n").map((line, lIdx) => (
                  <p key={lIdx} style={{ margin: "0 0 0.25rem 0" }}>{line}</p>
                ))}
              </div>
            ))}
            {isTyping && (
              <div className={`${styles.chatMessage} ${styles.msgBot} ${styles.typingIndicator}`}>
                <span>.</span><span>.</span><span>.</span>
              </div>
            )}
          </div>

          <div className={styles.suggestionsRow}>
            {suggestions.map((s, idx) => (
              <button 
                key={idx} 
                className={styles.suggestionBtn}
                onClick={() => handleSendChatMessage(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendChatMessage(chatInput);
            }} 
            className={styles.chatInputRow}
          >
            <input 
              type="text" 
              placeholder="Pregúntame algo..." 
              value={chatInput} 
              onChange={e => setChatInput(e.target.value)} 
              className={styles.chatInputField}
            />
            <button type="submit" className={styles.chatSendBtn}>
              ➔
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AppLogo from "@/components/AppLogo";
import styles from "./page.module.css";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const onboardingDone = localStorage.getItem("easylife_onboarding_done");
    if (!onboardingDone) {
      router.push("/onboarding");
    }
  }, [router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validación básica según requerimientos (mínimo 8 caracteres, etc. simulado aquí)
    if (!email || !password) {
      setError("Por favor, completa todos los campos.");
      return;
    }

    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    // Simulamos un inicio de sesión exitoso y guardamos en localStorage
    localStorage.setItem("easylife_user", JSON.stringify({ email }));

    // Redirigir al dashboard / despensa
    router.push("/dashboard");
  };

  return (
    <main className={styles.loginContainer}>
      <header className={styles.loginHeader}><AppLogo /></header>
      <form className={styles.formCard} onSubmit={handleLogin}>
        <div className={styles.formTitle}>
          <h1>Iniciar sesión</h1>
          <p>Entra para consultar tu despensa y tu plan semanal.</p>
        </div>
        {error && <p className={styles.error} role="alert">{error}</p>}

        <div className={styles.inputGroup}>
          <label htmlFor="email">Correo electrónico</label>
          <input
            type="email"
            id="email"
            autoComplete="email"
            className={styles.input}
            placeholder="tu@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="password">Contraseña</label>
          <input
            type="password"
            id="password"
            autoComplete="current-password"
            className={styles.input}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className={styles.submitBtn}>
          Ingresar
        </button>

        <p className={styles.registerLink}>
          ¿No tienes una cuenta? <Link href="/registro">Regístrate</Link>
        </p>
      </form>
    </main>
  );
}

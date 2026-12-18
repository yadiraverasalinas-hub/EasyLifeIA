"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AppLogo from "@/components/AppLogo";
import styles from "../page.module.css";

export default function Registro() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const onboardingDone = localStorage.getItem("easylife_onboarding_done");
    if (!onboardingDone) {
      router.push("/onboarding");
    }
  }, [router]);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password || !confirm) {
      setError("Por favor, completa todos los campos.");
      return;
    }
    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }
    if (password !== confirm) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Por favor, ingresa un correo electrónico válido.");
      return;
    }

    localStorage.setItem("easylife_user", JSON.stringify({ email, name }));
    router.push("/dashboard");
  };

  return (
    <main className={styles.loginContainer}>
      <header className={styles.loginHeader}><AppLogo /></header>
      <form className={styles.formCard} onSubmit={handleRegister}>
        <div className={styles.formTitle}>
          <h1>Crear una cuenta</h1>
          <p>Usa tu correo electrónico y una contraseña de al menos 8 caracteres.</p>
        </div>
        {error && <p className={styles.error} role="alert">{error}</p>}

        <div className={styles.inputGroup}>
          <label htmlFor="name">Nombre completo</label>
          <input
            type="text"
            id="name"
            autoComplete="name"
            className={styles.input}
            placeholder="Tu nombre"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="email">Correo electrónico</label>
          <input
            type="email"
            id="email"
            autoComplete="email"
            className={styles.input}
            placeholder="tu@correo.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="password">Contraseña</label>
          <input
            type="password"
            id="password"
            autoComplete="new-password"
            className={styles.input}
            placeholder="Mínimo 8 caracteres"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="confirm">Confirmar contraseña</label>
          <input
            type="password"
            id="confirm"
            autoComplete="new-password"
            className={styles.input}
            placeholder="Repite tu contraseña"
            value={confirm}
            onChange={e => setConfirm(e.target.value)}
            required
          />
        </div>

        <button type="submit" className={styles.submitBtn}>
          Registrarme
        </button>

        <p className={styles.registerLink}>
          ¿Ya tienes una cuenta? <Link href="/">Inicia sesión</Link>
        </p>
      </form>
    </main>
  );
}

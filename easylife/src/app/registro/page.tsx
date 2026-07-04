"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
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
      <div className="animate-fade-in" style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>

        <div className={styles.loginHeader}>
          <div className={styles.logo}>
            <Image
              src="/logo.jpeg"
              alt="EasyLife AI Logo"
              width={56}
              height={56}
              className={styles.logoImage}
              priority
            />
            <div className={styles.logoTextGroup}>
              <span className={styles.logoName}>EasyLife</span>
              <span className={styles.logoTagline}>AI</span>
            </div>
          </div>
        </div>

        <p className={styles.subtitle}>Crea tu cuenta y empieza a cocinar</p>

        <form className={`glass-panel ${styles.formCard}`} onSubmit={handleRegister}>
          <h2>Crear Cuenta</h2>
          <p style={{ marginBottom: "2rem", color: "var(--text-muted)", fontSize: "0.9rem" }}>Únete a EasyLife AI hoy</p>

          {error && (
            <div style={{ color: "var(--error)", background: "var(--primary-light)", padding: "0.75rem", borderRadius: "8px", marginBottom: "1.5rem", fontSize: "0.9rem" }}>
              {error}
            </div>
          )}

          <div className={styles.inputGroup}>
            <label htmlFor="name">Nombre completo</label>
            <input
              type="text"
              id="name"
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
              className={styles.input}
              placeholder="Repite tu contraseña"
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
              required
            />
          </div>

          <button type="submit" className={styles.submitBtn} style={{ marginTop: "0.5rem" }}>
            Registrarme
          </button>

          <p className={styles.registerLink}>
            ¿Ya tienes una cuenta? <Link href="/">Inicia sesión</Link>
          </p>
        </form>
      </div>
    </main>
  );
}

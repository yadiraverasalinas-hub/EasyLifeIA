"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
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

        <p className={styles.subtitle}>Tu asistente culinario personal</p>

        <form className={`glass-panel ${styles.formCard}`} onSubmit={handleLogin}>
          <h2>Iniciar Sesión</h2>
          <p style={{ marginBottom: "2rem", color: "var(--text-muted)", fontSize: "0.9rem" }}>Ingresa tus credenciales para continuar</p>
          
          {error && (
            <div style={{ color: "var(--error)", background: "var(--primary-light)", padding: "0.75rem", borderRadius: "8px", marginBottom: "1.5rem", fontSize: "0.9rem" }}>
              {error}
            </div>
          )}

          <div className={styles.inputGroup}>
            <label htmlFor="email">Correo electrónico</label>
            <input 
              type="email" 
              id="email"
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
              className={styles.input}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <Link href="#" className={styles.forgotPassword}>
            ¿Olvidaste tu contraseña?
          </Link>

          <button type="submit" className={styles.submitBtn}>
            Ingresar
          </button>

          <p className={styles.registerLink}>
            ¿No tienes una cuenta? <Link href="/registro">Regístrate</Link>
          </p>
        </form>
      </div>
    </main>
  );
}

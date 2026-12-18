"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppLogo from "@/components/AppLogo";
import Icon, { type IconName } from "@/components/Icon";
import styles from "./onboarding.module.css";

const steps: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "pantry",
    title: "Qué tienes en casa",
    description: "Registra tus ingredientes y consulta cuáles vencen pronto.",
  },
  {
    icon: "recipes",
    title: "Qué puedes cocinar",
    description: "Encuentra recetas según lo que tienes en la despensa y revisa qué ingredientes faltan.",
  },
  {
    icon: "calendar",
    title: "Qué vas a comprar",
    description: "Organiza tus comidas de la semana y crea la lista de compras a partir de las recetas elegidas.",
  },
  {
    icon: "wallet",
    title: "Cuánto vas gastando",
    description: "Registra tus gastos de alimentación y consulta cuánto queda de tu presupuesto.",
  },
];

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const current = steps[step];
  const isLast = step === steps.length - 1;

  const finish = (destination: "/" | "/registro") => {
    localStorage.setItem("easylife_onboarding_done", "true");
    router.push(destination);
  };

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <AppLogo />
        <button type="button" className={styles.textButton} onClick={() => finish("/registro")}>Omitir</button>
      </header>

      <section className={styles.content} aria-live="polite">
        <div className={styles.stepIcon}><Icon name={current.icon} size={36} /></div>
        <p className={styles.stepNumber}>Paso {step + 1} de {steps.length}</p>
        <h1>{current.title}</h1>
        <p className={styles.description}>{current.description}</p>
      </section>

      <div className={styles.actions}>
        <button type="button" className={styles.nextBtn}
          onClick={() => isLast ? finish("/registro") : setStep(step + 1)}>
          {isLast ? "Crear una cuenta" : "Continuar"}
          <Icon name="chevron" size={18} />
        </button>
        {step > 0 && (
          <button type="button" className={styles.textButton} onClick={() => setStep(step - 1)}>Atrás</button>
        )}
        <p className={styles.loginHint}>
          ¿Ya tienes cuenta?{" "}
          <button type="button" className={styles.textButton} onClick={() => finish("/")}>Inicia sesión</button>
        </p>
      </div>
    </main>
  );
}

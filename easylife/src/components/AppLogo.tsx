import Image from "next/image";
import { getAssetPath } from "@/lib/assets";

export default function AppLogo() {
  return (
    <picture>
      <source
        media="(prefers-color-scheme: dark)"
        srcSet={getAssetPath("/logo-transparente-oscuro.webp")}
      />
      <Image
        className="app-logo"
        src={getAssetPath("/logo-transparente.webp")}
        alt="EasyLife IA"
        width={640}
        height={240}
        loading="eager"
      />
    </picture>
  );
}

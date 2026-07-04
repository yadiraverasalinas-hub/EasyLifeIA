import Image from "next/image";
import { getAssetPath } from "@/lib/assets";

type AppLogoProps = {
  className?: string;
  size?: number;
  width?: number;
  height?: number;
};

export default function AppLogo({ className, size = 40, width, height }: AppLogoProps) {
  const logoWidth = width ?? size;
  const logoHeight = height ?? size;

  return (
    <div
      className={className}
      style={{
        width: logoWidth,
        height: logoHeight,
        minWidth: logoWidth,
        minHeight: logoHeight,
        flexShrink: 0,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--primary)",
        borderRadius: 18,
        overflow: "hidden",
      }}
    >
      <Image
        src={getAssetPath("/logo.jpg")}
        alt="EasyLife AI"
        width={logoWidth}
        height={logoHeight}
        style={{ width: "100%", height: "100%", objectFit: "contain", background: "transparent" }}
        priority
      />
    </div>
  );
}

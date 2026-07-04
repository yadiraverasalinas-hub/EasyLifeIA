import Image from "next/image";
import { getAssetPath } from "@/lib/assets";

type AppLogoProps = {
  className?: string;
  size?: number;
};

export default function AppLogo({ className, size = 40 }: AppLogoProps) {
  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        minWidth: size,
        minHeight: size,
        flexShrink: 0,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#d63d45",
        borderRadius: 18,
        overflow: "hidden",
      }}
    >
      <Image
        src={getAssetPath("/logo.jpg")}
        alt="EasyLife AI"
        width={size}
        height={size}
        style={{ width: "100%", height: "100%", objectFit: "contain", background: "transparent" }}
        priority
      />
    </div>
  );
}

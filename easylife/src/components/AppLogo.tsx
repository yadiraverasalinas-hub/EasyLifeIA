import Image from "next/image";
import { getAssetPath } from "@/lib/assets";

type AppLogoProps = {
  className?: string;
  size?: number;
};

export default function AppLogo({ className, size = 40 }: AppLogoProps) {
  return (
    <div className={className} style={{ width: size, height: size, minWidth: size, minHeight: size, flexShrink: 0 }}>
      <Image
        src={getAssetPath("/logo.jpeg")}
        alt="EasyLife AI"
        width={size}
        height={size}
        style={{ width: "100%", height: "100%", objectFit: "contain", borderRadius: 14 }}
        priority
      />
    </div>
  );
}

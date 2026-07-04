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
        borderRadius: 14,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #ff6b6b 0%, #ff8c42 100%)",
        color: "white",
        boxShadow: "0 8px 20px rgba(255, 107, 107, 0.25)",
        flexShrink: 0,
        overflow: "hidden",
      }}
      aria-label="EasyLife AI"
    >
      <svg viewBox="0 0 64 64" width={size * 0.6} height={size * 0.6} fill="none" aria-hidden="true">
        <path
          d="M20 16c0-4.4 3.6-8 8-8h8c4.4 0 8 3.6 8 8v2c0 2.2-1.8 4-4 4h-16c-2.2 0-4-1.8-4-4v-2Z"
          fill="white"
          opacity="0.95"
        />
        <path
          d="M16 24c0-4.4 3.6-8 8-8h16c4.4 0 8 3.6 8 8v4c0 2.2-1.8 4-4 4H20c-2.2 0-4-1.8-4-4v-4Z"
          fill="white"
          opacity="0.9"
        />
        <path
          d="M22 34c0-2.2 1.8-4 4-4h12c2.2 0 4 1.8 4 4v8c0 5.5-4.5 10-10 10s-10-4.5-10-10v-8Z"
          fill="white"
          opacity="0.8"
        />
      </svg>
    </div>
  );
}

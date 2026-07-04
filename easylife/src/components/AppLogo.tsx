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
        borderRadius: 16,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #fff7ed 0%, #ffe6d0 100%)",
        color: "#e63946",
        boxShadow: "0 10px 24px rgba(230, 57, 70, 0.18)",
        flexShrink: 0,
        overflow: "hidden",
        border: "2px solid #ffd2b3",
      }}
      aria-label="EasyLife AI"
    >
      <svg viewBox="0 0 64 64" width={size * 0.62} height={size * 0.62} fill="none" aria-hidden="true">
        <path d="M18 14c0-3.3 2.7-6 6-6h16c3.3 0 6 2.7 6 6v3c0 2.2-1.8 4-4 4H22c-2.2 0-4-1.8-4-4v-3Z" fill="#e63946" />
        <path d="M16 24c0-3.3 2.7-6 6-6h20c3.3 0 6 2.7 6 6v4c0 2.2-1.8 4-4 4H20c-2.2 0-4-1.8-4-4v-4Z" fill="#ff8c42" />
        <path d="M24 34c0-2.2 1.8-4 4-4h8c2.2 0 4 1.8 4 4v10c0 4.4-3.6 8-8 8s-8-3.6-8-8V34Z" fill="#ff6b6b" />
        <path d="M28 24h8" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M24 38h16" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

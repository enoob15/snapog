import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

// Font URLs (TTF format — required by Satori/og)
const INTER_BOLD_URL =
  "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuDyYMZg.ttf";
const INTER_REGULAR_URL =
  "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyfMZg.ttf";

// Cache fonts at module level
let interBold: ArrayBuffer | null = null;
let interRegular: ArrayBuffer | null = null;

async function loadFonts() {
  if (!interBold) {
    const res = await fetch(INTER_BOLD_URL);
    interBold = await res.arrayBuffer();
  }
  if (!interRegular) {
    const res = await fetch(INTER_REGULAR_URL);
    interRegular = await res.arrayBuffer();
  }
  return { interBold, interRegular };
}

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return { r, g, b };
}

function darken(hex: string, amount: number) {
  const { r, g, b } = hexToRgb(hex);
  const d = (v: number) => Math.max(0, Math.floor(v * (1 - amount)));
  return `rgb(${d(r)}, ${d(g)}, ${d(b)})`;
}

const fontSizeMap: Record<string, number> = {
  sm: 48,
  md: 56,
  lg: 64,
  xl: 80,
};

function GradientTemplate({
  title,
  subtitle,
  accent,
  fontSize,
}: {
  title: string;
  subtitle?: string;
  accent: string;
  fontSize: number;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        padding: "80px",
        background: `linear-gradient(135deg, #${accent} 0%, ${darken(accent, 0.5)} 50%, ${darken(accent, 0.75)} 100%)`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Radial overlay */}
      <div
        style={{
          position: "absolute",
          top: "-200px",
          right: "-200px",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)`,
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-100px",
          left: "-100px",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)`,
          display: "flex",
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          zIndex: 1,
          maxWidth: "900px",
        }}
      >
        <div
          style={{
            fontSize,
            fontFamily: "Inter Bold",
            fontWeight: 800,
            color: "white",
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            textShadow: "0 2px 20px rgba(0,0,0,0.3)",
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontSize: Math.floor(fontSize * 0.4),
              fontFamily: "Inter",
              fontWeight: 400,
              color: "rgba(255,255,255,0.85)",
              lineHeight: 1.4,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
      {/* Bottom accent bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "6px",
          background: "rgba(255,255,255,0.3)",
          display: "flex",
        }}
      />
    </div>
  );
}

function MinimalTemplate({
  title,
  subtitle,
  accent,
  fontSize,
  theme,
}: {
  title: string;
  subtitle?: string;
  accent: string;
  fontSize: number;
  theme: string;
}) {
  const isDark = theme === "dark";
  const bg = isDark ? "#0a0a0a" : "#fafafa";
  const fg = isDark ? "#ededed" : "#171717";
  const fgSub = isDark ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.5)";

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "80px",
        background: bg,
        textAlign: "center",
        position: "relative",
      }}
    >
      {/* Top accent line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "120px",
          height: "4px",
          background: `#${accent}`,
          borderRadius: "2px",
          display: "flex",
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
          maxWidth: "900px",
        }}
      >
        <div
          style={{
            fontSize,
            fontFamily: "Inter Bold",
            fontWeight: 800,
            color: fg,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontSize: Math.floor(fontSize * 0.38),
              fontFamily: "Inter",
              fontWeight: 400,
              color: fgSub,
              lineHeight: 1.5,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
      {/* Bottom accent line */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "120px",
          height: "4px",
          background: `#${accent}`,
          borderRadius: "2px",
          display: "flex",
        }}
      />
    </div>
  );
}

function BlogTemplate({
  title,
  subtitle,
  accent,
  fontSize,
}: {
  title: string;
  subtitle?: string;
  accent: string;
  fontSize: number;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "#0f0f0f",
        position: "relative",
      }}
    >
      {/* Left accent border */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: "60px",
          bottom: "60px",
          width: "6px",
          background: `#${accent}`,
          borderRadius: "0 3px 3px 0",
          display: "flex",
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", gap: "32px", paddingLeft: "20px" }}>
        {/* Blog category pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              background: `#${accent}`,
              color: "white",
              padding: "6px 16px",
              borderRadius: "20px",
              fontSize: 16,
              fontFamily: "Inter Bold",
              fontWeight: 600,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            Article
          </div>
          <div
            style={{
              color: "rgba(255,255,255,0.4)",
              fontSize: 16,
              fontFamily: "Inter",
            }}
          >
            5 min read
          </div>
        </div>
        <div
          style={{
            fontSize: Math.floor(fontSize * 0.9),
            fontFamily: "Inter Bold",
            fontWeight: 800,
            color: "#ededed",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            maxWidth: "850px",
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontSize: Math.floor(fontSize * 0.35),
              fontFamily: "Inter",
              fontWeight: 400,
              color: "rgba(255,255,255,0.55)",
              lineHeight: 1.5,
              maxWidth: "700px",
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
}

function ProductTemplate({
  title,
  subtitle,
  accent,
  fontSize,
}: {
  title: string;
  subtitle?: string;
  accent: string;
  fontSize: number;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "80px",
        background: `linear-gradient(180deg, #0a0a0a 0%, #111 100%)`,
        position: "relative",
        textAlign: "center",
      }}
    >
      {/* Glow effect */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "500px",
          height: "300px",
          borderRadius: "50%",
          background: `radial-gradient(ellipse, rgba(${hexToRgb(accent).r},${hexToRgb(accent).g},${hexToRgb(accent).b},0.15) 0%, transparent 70%)`,
          display: "flex",
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "28px",
          zIndex: 1,
        }}
      >
        {/* Launch badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            border: `1px solid rgba(${hexToRgb(accent).r},${hexToRgb(accent).g},${hexToRgb(accent).b},0.4)`,
            borderRadius: "30px",
            padding: "8px 20px",
            background: `rgba(${hexToRgb(accent).r},${hexToRgb(accent).g},${hexToRgb(accent).b},0.1)`,
          }}
        >
          <div style={{ fontSize: 14, color: `#${accent}`, fontFamily: "Inter Bold", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            🚀 Now Available
          </div>
        </div>
        <div
          style={{
            fontSize,
            fontFamily: "Inter Bold",
            fontWeight: 900,
            color: "white",
            lineHeight: 1.05,
            letterSpacing: "-0.04em",
            maxWidth: "900px",
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontSize: Math.floor(fontSize * 0.36),
              fontFamily: "Inter",
              fontWeight: 400,
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.5,
              maxWidth: "650px",
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
}

function DarkTemplate({
  title,
  subtitle,
  accent,
  fontSize,
}: {
  title: string;
  subtitle?: string;
  accent: string;
  fontSize: number;
}) {
  const { r, g, b } = hexToRgb(accent);
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: "80px",
        background: `linear-gradient(160deg, #0a0a0a 0%, #0d0d0d 40%, #111 100%)`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Noise-like grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(circle at 20% 30%, rgba(${r},${g},${b},0.08) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(${r},${g},${b},0.05) 0%, transparent 50%)`,
          display: "flex",
        }}
      />
      {/* Top-right glow */}
      <div
        style={{
          position: "absolute",
          top: "-100px",
          right: "-50px",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(${r},${g},${b},0.12) 0%, transparent 60%)`,
          display: "flex",
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", gap: "20px", zIndex: 1, maxWidth: "950px" }}>
        <div
          style={{
            fontSize,
            fontFamily: "Inter Bold",
            fontWeight: 800,
            color: `#${accent}`,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontSize: Math.floor(fontSize * 0.38),
              fontFamily: "Inter",
              fontWeight: 400,
              color: "rgba(255,255,255,0.5)",
              lineHeight: 1.5,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
}

// Error fallback
function ErrorImage({ message }: { message: string }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#1a1a1a",
        color: "#ef4444",
        fontSize: 32,
        fontFamily: "Inter Bold",
        gap: "16px",
      }}
    >
      <div style={{ fontSize: 48 }}>⚠️</div>
      <div>{message}</div>
    </div>
  );
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;

    const title = searchParams.get("title");
    if (!title) {
      return new ImageResponse(<ErrorImage message="Missing required parameter: title" />, {
        width: 1200,
        height: 630,
      });
    }

    const subtitle = searchParams.get("subtitle") || undefined;
    const template = searchParams.get("template") || "gradient";
    const theme = searchParams.get("theme") || "dark";
    const accent = searchParams.get("accent") || "6366f1";
    const sizeKey = searchParams.get("fontSize") || "lg";
    const fontSize = fontSizeMap[sizeKey] || 64;

    const fonts = await loadFonts();

    const templateMap: Record<string, React.ReactElement> = {
      gradient: <GradientTemplate title={title} subtitle={subtitle} accent={accent} fontSize={fontSize} />,
      minimal: <MinimalTemplate title={title} subtitle={subtitle} accent={accent} fontSize={fontSize} theme={theme} />,
      blog: <BlogTemplate title={title} subtitle={subtitle} accent={accent} fontSize={fontSize} />,
      product: <ProductTemplate title={title} subtitle={subtitle} accent={accent} fontSize={fontSize} />,
      dark: <DarkTemplate title={title} subtitle={subtitle} accent={accent} fontSize={fontSize} />,
    };

    const element = templateMap[template] || templateMap.gradient;

    return new ImageResponse(element, {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Inter Bold", data: fonts.interBold!, style: "normal", weight: 800 },
        { name: "Inter", data: fonts.interRegular!, style: "normal", weight: 400 },
      ],
      headers: {
        "Cache-Control": "public, s-maxage=31536000, stale-while-revalidate=86400",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET",
      },
    });
  } catch (err) {
    console.error("OG generation error:", err);
    return new ImageResponse(<ErrorImage message="Image generation failed" />, {
      width: 1200,
      height: 630,
    });
  }
}

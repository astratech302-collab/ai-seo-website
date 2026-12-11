import { ImageResponse } from "next/og";
import { AI_SEO_ENABLED, ORG_NAME, TAGLINE } from "@/config/site";

export const alt = AI_SEO_ENABLED
  ? "Geobuild — Be the Brand AI Recommends"
  : "Geobuild — Self-Improving Storefronts for Shopify";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  const headline = AI_SEO_ENABLED
    ? "Be the brand AI recommends."
    : "Self-improving storefronts.";
  const sub = AI_SEO_ENABLED
    ? "Agent-run AEO, GEO & SEO for brands — with a human strategist making the final call."
    : "Matched landing pages, 1:1 session sorting, and prompt-driven A/B tests for Shopify.";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(160deg, #E8F1FC 0%, #F7FAFF 52%, #FFFFFF 100%)",
          color: "#0A0B0D",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: "#0A0B0D",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 5 A7 7 0 1 0 16.9 7"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 14 L15.4 8.6"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M11.7 8.6 L15.4 8.6 L15.4 12.3"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span style={{ fontSize: 30, fontWeight: 600, letterSpacing: "-0.02em" }}>
              {ORG_NAME}
            </span>
          </div>
          <div
            style={{
              fontSize: 20,
              color: "#3F4756",
              border: "1px solid rgba(10, 11, 13, 0.14)",
              borderRadius: 999,
              padding: "10px 22px",
              background: "rgba(255, 255, 255, 0.72)",
            }}
          >
            {TAGLINE}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 960 }}>
          <div
            style={{
              fontSize: 74,
              fontWeight: 500,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#0A0B0D",
            }}
          >
            {headline}
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.45,
              color: "#3F4756",
              maxWidth: 880,
            }}
          >
            {sub}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(10, 11, 13, 0.1)",
            paddingTop: 24,
            fontSize: 22,
            color: "#525C6D",
          }}
        >
          <span>geobuild.in</span>
          <span>Shopify Storefront Optimization</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

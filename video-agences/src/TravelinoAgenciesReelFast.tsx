import React from "react";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";
import { loadFont as loadRoboto } from "@remotion/google-fonts/Roboto";
import { loadFont as loadCairo } from "@remotion/google-fonts/Cairo";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const { fontFamily: oswaldFont } = loadOswald("normal", {
  weights: ["700"],
  subsets: ["latin"],
});
const { fontFamily: robotoFont } = loadRoboto("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});
const { fontFamily: cairoFont } = loadCairo("normal", {
  weights: ["600", "800"],
  subsets: ["arabic", "latin"],
});

const BRAND = {
  blue950: "#09163B",
  blue900: "#132C6E",
  blue600: "#0F69B4",
  cyan400: "#1CACE0",
  sky300: "#5BC8F2",
  sky200: "#B4E2FA",
  white: "#FFFFFF",
};

const glassCardStyle: React.CSSProperties = {
  background:
    "linear-gradient(135deg, rgba(9,22,59,0.92) 0%, rgba(19,44,110,0.86) 100%)",
  border: "2px solid rgba(91,200,242,0.62)",
  borderRadius: 28,
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  boxShadow: "0 24px 70px rgba(9,22,59,0.58), 0 0 42px rgba(28,172,224,0.24)",
  padding: "36px 40px",
  color: BRAND.white,
};

export const TravelinoAgenciesReelFast: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const easeInOut = Easing.bezier(0.45, 0, 0.25, 1);

  // Plate opacities (540 frames = 18s @ 30fps)
  // 0-90: Morocco overview
  // 78-276: Agadir 3D
  // 262-330: Morocco flight transition
  // 318-468: Casablanca 3D
  // 456-540: Brand Outro
  const morocco1Op = interpolate(frame, [0, 72, 92], [1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const agadirOp = interpolate(frame, [72, 94, 258, 280], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const morocco2Op = interpolate(frame, [258, 278, 316, 338], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const casaOp = interpolate(frame, [316, 338, 452, 472], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Smooth Ken Burns motion on each 3D plate
  const morocco1Scale = interpolate(frame, [0, 92], [1.0, 1.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOut,
  });
  const agadirScale = interpolate(frame, [72, 280], [1.02, 1.16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOut,
  });
  const agadirX = interpolate(frame, [72, 280], [0, -24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const agadirY = interpolate(frame, [72, 280], [14, -18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const morocco2Scale = interpolate(frame, [258, 338], [1.08, 1.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOut,
  });
  const morocco2Y = interpolate(frame, [258, 338], [60, -70], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOut,
  });

  const casaScale = interpolate(frame, [316, 472], [1.02, 1.17], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOut,
  });
  const casaX = interpolate(frame, [316, 472], [20, -22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const casaY = interpolate(frame, [316, 472], [16, -20], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // UI Card animations
  const introOpacity = interpolate(frame, [0, 66, 84], [1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const introY = interpolate(frame, [66, 84], [0, 40], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const agadirCardOp = interpolate(frame, [96, 114, 248, 266], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const agadirCardY = interpolate(frame, [96, 116], [56, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const flyBadgeOp = interpolate(frame, [268, 282, 314, 328], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const casaCardOp = interpolate(frame, [338, 356, 444, 460], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const casaCardY = interpolate(frame, [338, 358], [56, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const outroOp = interpolate(frame, [456, 474], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroScale = spring({
    frame: Math.max(0, frame - 460),
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  // Subtle radar pulse on the active city scene
  const pulse = (frame % 36) / 36;
  const pulseScale = interpolate(pulse, [0, 1], [0.55, 2.2]);
  const pulseOpacity = interpolate(pulse, [0, 0.2, 1], [0.65, 0.45, 0]);

  // Top progress bar (classic Story/Reel polish)
  const progressPct = interpolate(frame, [0, 539], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.blue950,
        fontFamily: robotoFont,
        overflow: "hidden",
      }}
    >
      {/* SCENE 1 PLATE: Morocco Overview */}
      {morocco1Op > 0.01 && (
        <AbsoluteFill style={{ opacity: morocco1Op }}>
          <Img
            src={staticFile("plate-morocco.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${morocco1Scale})`,
            }}
          />
        </AbsoluteFill>
      )}

      {/* SCENE 2 PLATE: Agadir — Cité Salam (Real 3D Buildings) */}
      {agadirOp > 0.01 && (
        <AbsoluteFill style={{ opacity: agadirOp }}>
          <Img
            src={staticFile("plate-agadir.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${agadirScale}) translate3d(${agadirX}px, ${agadirY}px, 0)`,
            }}
          />
          {/* Live Pulsing Cyan Radar Ring */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "46%",
              width: 110,
              height: 110,
              marginLeft: -55,
              marginTop: -55,
              borderRadius: "50%",
              border: "5px solid #1CACE0",
              transform: `scale(${pulseScale})`,
              opacity: pulseOpacity,
              pointerEvents: "none",
            }}
          />
        </AbsoluteFill>
      )}

      {/* SCENE 3 PLATE: Flight Transition (Agadir -> Casablanca) */}
      {morocco2Op > 0.01 && (
        <AbsoluteFill style={{ opacity: morocco2Op }}>
          <Img
            src={staticFile("plate-morocco.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${morocco2Scale}) translate3d(0, ${morocco2Y}px, 0)`,
            }}
          />
        </AbsoluteFill>
      )}

      {/* SCENE 4 PLATE: Casablanca — 96 Bd Anfa (Real 3D Buildings) */}
      {casaOp > 0.01 && (
        <AbsoluteFill style={{ opacity: casaOp }}>
          <Img
            src={staticFile("plate-casa.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${casaScale}) translate3d(${casaX}px, ${casaY}px, 0)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "46%",
              width: 110,
              height: 110,
              marginLeft: -55,
              marginTop: -55,
              borderRadius: "50%",
              border: "5px solid #1CACE0",
              transform: `scale(${pulseScale})`,
              opacity: pulseOpacity,
              pointerEvents: "none",
            }}
          />
        </AbsoluteFill>
      )}

      {/* Top Subtle Progress Bar */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 60,
          right: 60,
          height: 6,
          borderRadius: 999,
          backgroundColor: "rgba(255,255,255,0.22)",
          overflow: "hidden",
          zIndex: 30,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progressPct}%`,
            borderRadius: 999,
            background: "linear-gradient(90deg, #1CACE0 0%, #5BC8F2 100%)",
          }}
        />
      </div>

      {/* Top Persistent Header Badge */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: frame < 458 ? 1 : 0,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            background: "rgba(255,255,255,0.96)",
            border: "2px solid rgba(91,200,242,0.75)",
            borderRadius: 999,
            padding: "10px 26px 10px 20px",
            boxShadow: "0 12px 32px rgba(9,22,59,0.45)",
          }}
        >
          <Img
            src={staticFile("logo-travelino.png")}
            style={{ height: 48, width: "auto", objectFit: "contain" }}
          />
          <span
            style={{
              fontFamily: oswaldFont,
              color: BRAND.blue950,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 1.5,
            }}
          >
            TRAVELINO
          </span>
        </div>

        <div
          style={{
            background: "linear-gradient(135deg, #0F69B4 0%, #1CACE0 100%)",
            color: BRAND.white,
            borderRadius: 999,
            padding: "14px 24px",
            fontFamily: oswaldFont,
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: 1,
            boxShadow: "0 10px 28px rgba(28,172,224,0.45)",
          }}
        >
          ★ 4.9 / 5 GOOGLE
        </div>
      </div>

      {/* SCENE 1: INTRO HOOK */}
      {introOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 64,
            right: 64,
            bottom: 165,
            opacity: introOpacity,
            transform: `translateY(${introY}px)`,
          }}
        >
          <div style={{ ...glassCardStyle, textAlign: "center" }}>
            <div
              style={{
                fontFamily: oswaldFont,
                color: BRAND.sky300,
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: 3,
                marginBottom: 10,
              }}
            >
              AGADIR &amp; CASABLANCA
            </div>
            <div
              dir="rtl"
              style={{
                fontFamily: cairoFont,
                color: BRAND.white,
                fontSize: 82,
                fontWeight: 800,
                lineHeight: 1.15,
                marginBottom: 14,
              }}
            >
              فين تلقانا؟
            </div>
            <div
              dir="rtl"
              style={{
                fontFamily: cairoFont,
                color: BRAND.sky200,
                fontSize: 40,
                fontWeight: 600,
              }}
            >
              2 وكالات قراب ليك باش تخطط رحلتك الجاية
            </div>
          </div>
        </div>
      )}

      {/* SCENE 2: AGADIR AGENCY CARD */}
      {agadirCardOp > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 64,
            right: 64,
            bottom: 130,
            opacity: agadirCardOp,
            transform: `translateY(${agadirCardY}px)`,
          }}
        >
          <div style={glassCardStyle}>
            <div
              style={{
                display: "inline-block",
                background: "linear-gradient(135deg, #0F69B4 0%, #1CACE0 100%)",
                borderRadius: 999,
                padding: "8px 22px",
                fontFamily: oswaldFont,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 2,
                marginBottom: 18,
              }}
            >
              SIÈGE · AGENCE 01
            </div>
            <div
              style={{
                fontFamily: oswaldFont,
                fontSize: 64,
                fontWeight: 700,
                letterSpacing: 1.5,
                lineHeight: 1.05,
                marginBottom: 16,
              }}
            >
              AGADIR — CITÉ SALAM
            </div>
            <div
              style={{
                fontSize: 34,
                lineHeight: 1.38,
                color: BRAND.sky200,
                marginBottom: 24,
              }}
            >
              Rue El Maader, Imm Lkheir
              <br />
              2e étage, Bur. 13, Cité Salam
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                borderTop: "1.5px solid rgba(180,226,250,0.3)",
                paddingTop: 20,
                fontFamily: oswaldFont,
                fontSize: 34,
                letterSpacing: 1,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              <div>
                <span style={{ color: BRAND.sky300 }}>FIXE :</span> 0528 22 53
                98
              </div>
              <div>
                <span style={{ color: BRAND.sky300 }}>WHATSAPP :</span> 0661 90
                54 96
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SCENE 3: FLYING TRANSITION BADGE */}
      {flyBadgeOp > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 80,
            right: 80,
            bottom: 220,
            display: "flex",
            justifyContent: "center",
            opacity: flyBadgeOp,
          }}
        >
          <div
            style={{
              background:
                "linear-gradient(135deg, rgba(19,44,110,0.94) 0%, rgba(15,105,180,0.94) 100%)",
              border: "2px solid rgba(91,200,242,0.78)",
              borderRadius: 999,
              padding: "20px 44px",
              fontFamily: oswaldFont,
              color: BRAND.white,
              fontSize: 42,
              fontWeight: 700,
              letterSpacing: 2,
              boxShadow: "0 18px 50px rgba(9,22,59,0.58)",
            }}
          >
            AGADIR ⟶ CASABLANCA
          </div>
        </div>
      )}

      {/* SCENE 4: CASABLANCA AGENCY CARD */}
      {casaCardOp > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 64,
            right: 64,
            bottom: 130,
            opacity: casaCardOp,
            transform: `translateY(${casaCardY}px)`,
          }}
        >
          <div style={glassCardStyle}>
            <div
              style={{
                display: "inline-block",
                background: "linear-gradient(135deg, #0F69B4 0%, #1CACE0 100%)",
                borderRadius: 999,
                padding: "8px 22px",
                fontFamily: oswaldFont,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 2,
                marginBottom: 18,
              }}
            >
              AGENCE 02 · CENTRE VILLE
            </div>
            <div
              style={{
                fontFamily: oswaldFont,
                fontSize: 64,
                fontWeight: 700,
                letterSpacing: 1.5,
                lineHeight: 1.05,
                marginBottom: 16,
              }}
            >
              CASABLANCA — BD ANFA
            </div>
            <div
              style={{
                fontSize: 34,
                lineHeight: 1.38,
                color: BRAND.sky200,
                marginBottom: 24,
              }}
            >
              96 Bd Anfa, Rés. Printemps d’Anfa
              <br />
              9e étage, Bur. 93, Casablanca
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                borderTop: "1.5px solid rgba(180,226,250,0.3)",
                paddingTop: 20,
                fontFamily: oswaldFont,
                fontSize: 34,
                letterSpacing: 1,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              <div>
                <span style={{ color: BRAND.sky300 }}>WHATSAPP :</span> 0661 43
                35 85
              </div>
              <div>
                <span style={{ color: BRAND.sky300 }}>B2B / DIR :</span> 0600 90
                01 01
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SCENE 5: OUTRO CTA */}
      {outroOp > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: outroOp,
            background:
              "linear-gradient(135deg, #09163B 0%, #132C6E 52%, #0F69B4 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 80px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              transform: `scale(${interpolate(outroScale, [0, 1], [0.88, 1])})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
            }}
          >
            <div
              style={{
                background: "#FFFFFF",
                borderRadius: 34,
                padding: "28px 46px",
                marginBottom: 44,
                boxShadow:
                  "0 22px 60px rgba(9,22,59,0.5), 0 0 40px rgba(91,200,242,0.3)",
              }}
            >
              <Img
                src={staticFile("logo-travelino.png")}
                style={{ width: 290, height: "auto", display: "block" }}
              />
            </div>

            <div
              style={{
                fontFamily: oswaldFont,
                color: BRAND.sky300,
                fontSize: 38,
                fontWeight: 700,
                letterSpacing: 4,
                marginBottom: 16,
              }}
            >
              VOTRE VOYAGE COMMENCE ICI
            </div>
            <div
              dir="rtl"
              style={{
                fontFamily: cairoFont,
                color: BRAND.white,
                fontSize: 58,
                fontWeight: 800,
                lineHeight: 1.25,
                marginBottom: 52,
              }}
            >
              مرحبا بك عندنا فـ أكادير وكازا
            </div>

            <div
              style={{
                width: "100%",
                background: "rgba(9,22,59,0.58)",
                border: "2px solid rgba(91,200,242,0.58)",
                borderRadius: 28,
                padding: "36px 44px",
                display: "flex",
                flexDirection: "column",
                gap: 20,
                fontFamily: oswaldFont,
                fontSize: 36,
                letterSpacing: 1.2,
                color: BRAND.white,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              <div>
                <span style={{ color: BRAND.sky300 }}>AGADIR :</span> 0661 90 54
                96
              </div>
              <div>
                <span style={{ color: BRAND.sky300 }}>CASA :</span> 0661 43 35
                85
              </div>
              <div
                style={{
                  marginTop: 10,
                  padding: "16px 32px",
                  borderRadius: 999,
                  background:
                    "linear-gradient(135deg, #0F69B4 0%, #1CACE0 100%)",
                  fontSize: 38,
                  letterSpacing: 2,
                }}
              >
                TRAVELINO.SITE
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Map Attribution */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          right: 64,
          fontSize: 20,
          color: "rgba(180,226,250,0.75)",
          fontFamily: robotoFont,
          opacity: frame < 458 ? 1 : 0,
        }}
      >
        © OpenFreeMap · © OpenStreetMap
      </div>
    </AbsoluteFill>
  );
};

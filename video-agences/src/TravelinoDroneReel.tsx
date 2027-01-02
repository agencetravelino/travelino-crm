import React from "react";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";
import { loadFont as loadRoboto } from "@remotion/google-fonts/Roboto";
import { loadFont as loadCairo } from "@remotion/google-fonts/Cairo";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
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

export interface TravelinoDroneReelProps {
  /** Set true once public/agadir-drone.mp4 exists (Option A / Option B clip) */
  hasAgadirVideo?: boolean;
  /** Set true once public/casa-drone.mp4 exists (Option A / Option B clip) */
  hasCasaVideo?: boolean;
  /** Set true once public/voiceover-darija.wav exists (Gemini TTS / real audio) */
  hasVoiceover?: boolean;
}

const BRAND = {
  blue950: "#09163B",
  blue900: "#132C6E",
  cyan400: "#1CACE0",
  sky300: "#5BC8F2",
  sky200: "#B4E2FA",
  white: "#FFFFFF",
};

const glassCard: React.CSSProperties = {
  background:
    "linear-gradient(135deg, rgba(9,22,59,0.92) 0%, rgba(19,44,110,0.86) 100%)",
  border: "2px solid rgba(91,200,242,0.62)",
  borderRadius: 28,
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  boxShadow: "0 24px 70px rgba(9,22,59,0.58), 0 0 42px rgba(28,172,224,0.24)",
  padding: "32px 38px",
  color: BRAND.white,
};

const LandmarkPill: React.FC<{
  step: string;
  label: string;
  sublabel?: string;
  visible: boolean;
}> = ({ step, label, sublabel, visible }) => {
  if (!visible) return null;
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 16,
        background:
          "linear-gradient(135deg, rgba(9,22,59,0.92) 0%, rgba(15,105,180,0.92) 100%)",
        border: "2px solid rgba(91,200,242,0.75)",
        borderRadius: 999,
        padding: "14px 28px 14px 18px",
        boxShadow: "0 16px 40px rgba(9,22,59,0.55)",
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #0F69B4 0%, #1CACE0 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: oswaldFont,
          fontSize: 26,
          fontWeight: 700,
          color: BRAND.white,
        }}
      >
        {step}
      </div>
      <div dir="rtl" style={{ textAlign: "right" }}>
        <div
          style={{
            fontFamily: cairoFont,
            fontSize: 32,
            fontWeight: 800,
            color: BRAND.white,
            lineHeight: 1.1,
          }}
        >
          {label}
        </div>
        {sublabel && (
          <div
            style={{
              fontFamily: robotoFont,
              fontSize: 22,
              color: BRAND.sky200,
              marginTop: 2,
            }}
          >
            {sublabel}
          </div>
        )}
      </div>
    </div>
  );
};

export const TravelinoDroneReel: React.FC<TravelinoDroneReelProps> = ({
  hasAgadirVideo = false,
  hasCasaVideo = false,
  hasVoiceover = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timeline (750 frames = 25s @ 30fps)
  // 0-90 (0-3s): Intro hook
  // 90-360 (3-12s): Agadir drone route (Aswak Assalam -> Hay Assalam -> Rue El Maader)
  // 360-420 (12-14s): Fast flight transition to Casablanca
  // 420-645 (14-21.5s): Casablanca drone route (Twin Center -> Bd Anfa -> 96 Bd d'Anfa)
  // 645-750 (21.5-25s): Brand Outro CTA
  const progressPct = interpolate(frame, [0, 749], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const introOp = interpolate(frame, [0, 75, 92], [1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const agadirOp = interpolate(frame, [84, 100, 348, 366], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const transitOp = interpolate(frame, [356, 370, 410, 424], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const casaOp = interpolate(frame, [414, 430, 634, 650], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroOp = interpolate(frame, [640, 660], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const agadirStep =
    frame >= 90 && frame < 180
      ? { step: "1", label: "أسواق السلام", sublabel: "Barreau Est-Ouest" }
      : frame >= 180 && frame < 270
        ? { step: "2", label: "مدارة حي السلام", sublabel: "Entrée Hay Assalam" }
        : frame >= 270 && frame < 360
          ? { step: "3", label: "عمارة الخير — مكتب 13", sublabel: "Rue El Maader, 2e étage" }
          : null;

  const casaStep =
    frame >= 420 && frame < 495
      ? { step: "1", label: "Twin Center", sublabel: "Bd Zerktouni" }
      : frame >= 495 && frame < 570
        ? { step: "2", label: "شارع أنفا", sublabel: "Boulevard d’Anfa" }
        : frame >= 570 && frame < 645
          ? { step: "3", label: "96 Bd d’Anfa — مكتب 93", sublabel: "Rés. Printemps d’Anfa, 9e étage" }
          : null;

  const outroScale = spring({
    frame: Math.max(0, frame - 645),
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.blue950,
        fontFamily: robotoFont,
        overflow: "hidden",
      }}
    >
      {hasVoiceover && <Audio src={staticFile("voiceover-darija.wav")} />}

      {/* Intro Background */}
      {introOp > 0.01 && (
        <AbsoluteFill style={{ opacity: introOp }}>
          <Img
            src={staticFile("plate-morocco.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${interpolate(frame, [0, 92], [1.0, 1.16], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.45, 0, 0.25, 1),
              })})`,
            }}
          />
        </AbsoluteFill>
      )}

      {/* Agadir Drone Clip (or 3D map plate fallback) */}
      {agadirOp > 0.01 && (
        <AbsoluteFill style={{ opacity: agadirOp }}>
          <Sequence from={84} durationInFrames={282}>
            {hasAgadirVideo ? (
              <OffthreadVideo
                src={staticFile("agadir-drone.mp4")}
                muted
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <Img
                src={staticFile("plate-agadir.png")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: `scale(${interpolate(frame, [84, 366], [1.02, 1.2], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })})`,
                }}
              />
            )}
          </Sequence>
        </AbsoluteFill>
      )}

      {/* Morocco Transit */}
      {transitOp > 0.01 && (
        <AbsoluteFill style={{ opacity: transitOp }}>
          <Img
            src={staticFile("plate-morocco.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(1.18) translateY(${interpolate(
                frame,
                [356, 424],
                [50, -60],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              )}px)`,
            }}
          />
        </AbsoluteFill>
      )}

      {/* Casablanca Drone Clip (or 3D map plate fallback) */}
      {casaOp > 0.01 && (
        <AbsoluteFill style={{ opacity: casaOp }}>
          <Sequence from={414} durationInFrames={236}>
            {hasCasaVideo ? (
              <OffthreadVideo
                src={staticFile("casa-drone.mp4")}
                muted
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <Img
                src={staticFile("plate-casa.png")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: `scale(${interpolate(frame, [414, 650], [1.02, 1.2], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })})`,
                }}
              />
            )}
          </Sequence>
        </AbsoluteFill>
      )}

      {/* Subtle Progress Bar */}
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

      {/* Persistent Brand Header */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: frame < 642 ? 1 : 0,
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
            style={{ height: 46, width: "auto", objectFit: "contain" }}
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
          }}
        >
          ★ 4.9 / 5 GOOGLE
        </div>
      </div>

      {/* Dynamic Landmark Pills */}
      {agadirStep && (
        <div
          style={{
            position: "absolute",
            top: 210,
            left: 60,
            right: 60,
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <LandmarkPill {...agadirStep} visible />
        </div>
      )}
      {casaStep && (
        <div
          style={{
            position: "absolute",
            top: 210,
            left: 60,
            right: 60,
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <LandmarkPill {...casaStep} visible />
        </div>
      )}

      {/* Intro Card */}
      {introOp > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 64,
            right: 64,
            bottom: 165,
            opacity: introOp,
          }}
        >
          <div style={{ ...glassCard, textAlign: "center" }}>
            <div
              style={{
                fontFamily: oswaldFont,
                color: BRAND.sky300,
                fontSize: 30,
                letterSpacing: 3,
                marginBottom: 8,
              }}
            >
              ITINÉRAIRE DRONE · AGADIR &amp; CASA
            </div>
            <div
              dir="rtl"
              style={{
                fontFamily: cairoFont,
                fontSize: 78,
                fontWeight: 800,
                lineHeight: 1.15,
                marginBottom: 10,
              }}
            >
              فين تلقانا؟
            </div>
            <div
              dir="rtl"
              style={{
                fontFamily: cairoFont,
                fontSize: 38,
                color: BRAND.sky200,
              }}
            >
              تبع الدرون وغادي يوريك الطريق نيشان
            </div>
          </div>
        </div>
      )}

      {/* Agadir Info Card */}
      {agadirOp > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 64,
            right: 64,
            bottom: 120,
            opacity: agadirOp,
          }}
        >
          <div style={glassCard}>
            <div
              style={{
                fontFamily: oswaldFont,
                fontSize: 56,
                fontWeight: 700,
                marginBottom: 10,
              }}
            >
              AGADIR — CITÉ SALAM
            </div>
            <div style={{ fontSize: 32, color: BRAND.sky200, marginBottom: 14 }}>
              Rue El Maader, Imm Lkheir, 2e étage, Bur. 13
            </div>
            <div
              style={{
                fontFamily: oswaldFont,
                fontSize: 32,
                color: BRAND.white,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              <span style={{ color: BRAND.sky300 }}>FIXE :</span> 0528 22 53 98
              &nbsp;·&nbsp;
              <span style={{ color: BRAND.sky300 }}>WA :</span> 0661 90 54 96
            </div>
          </div>
        </div>
      )}

      {/* Transit Pill */}
      {transitOp > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 80,
            right: 80,
            bottom: 220,
            display: "flex",
            justifyContent: "center",
            opacity: transitOp,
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
            }}
          >
            AGADIR ⟶ CASABLANCA
          </div>
        </div>
      )}

      {/* Casablanca Info Card */}
      {casaOp > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 64,
            right: 64,
            bottom: 120,
            opacity: casaOp,
          }}
        >
          <div style={glassCard}>
            <div
              style={{
                fontFamily: oswaldFont,
                fontSize: 56,
                fontWeight: 700,
                marginBottom: 10,
              }}
            >
              CASABLANCA — 96 BD ANFA
            </div>
            <div style={{ fontSize: 32, color: BRAND.sky200, marginBottom: 14 }}>
              Rés. Printemps d’Anfa, 9e étage, Bur. 93
            </div>
            <div
              style={{
                fontFamily: oswaldFont,
                fontSize: 32,
                color: BRAND.white,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              <span style={{ color: BRAND.sky300 }}>WA :</span> 0661 43 35 85
              &nbsp;·&nbsp;
              <span style={{ color: BRAND.sky300 }}>B2B :</span> 0600 90 01 01
            </div>
          </div>
        </div>
      )}

      {/* Outro */}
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
                boxShadow: "0 22px 60px rgba(9,22,59,0.5)",
              }}
            >
              <Img
                src={staticFile("logo-travelino.png")}
                style={{ width: 280, height: "auto", display: "block" }}
              />
            </div>
            <div
              dir="rtl"
              style={{
                fontFamily: cairoFont,
                fontSize: 58,
                fontWeight: 800,
                color: BRAND.white,
                marginBottom: 48,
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
                padding: "34px 44px",
                fontFamily: oswaldFont,
                fontSize: 36,
                color: BRAND.white,
                display: "flex",
                flexDirection: "column",
                gap: 18,
              }}
            >
              <div>
                <span style={{ color: BRAND.sky300 }}>AGADIR :</span> 0661 90 54 96
              </div>
              <div>
                <span style={{ color: BRAND.sky300 }}>CASA :</span> 0661 43 35 85
              </div>
              <div
                style={{
                  marginTop: 8,
                  padding: "14px 28px",
                  borderRadius: 999,
                  background: "linear-gradient(135deg, #0F69B4 0%, #1CACE0 100%)",
                  fontSize: 38,
                }}
              >
                TRAVELINO.SITE
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

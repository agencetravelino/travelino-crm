import React, { useEffect, useRef, useState } from "react";
import * as turf from "@turf/turf";
import * as maplibregl from "maplibre-gl";
import type { GeoJSONSource, Map as MapLibreMap } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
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
  useDelayRender,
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

const AGADIR: [number, number] = [-9.5479748, 30.401701];
const CASA: [number, number] = [-7.6355966, 33.5912302];
const MOROCCO_CENTER: [number, number] = [-8.55, 31.85];

const ROUTE_LINE = turf.greatCircle(AGADIR, CASA, { npoints: 100 });
const ROUTE_STR =
  ROUTE_LINE.geometry.type === "LineString"
    ? turf.lineString(ROUTE_LINE.geometry.coordinates)
    : turf.lineString(ROUTE_LINE.geometry.coordinates[0]);
const ROUTE_DISTANCE = turf.length(ROUTE_STR);

const AGENCY_MARKERS = turf.featureCollection([
  turf.point(AGADIR, { name: "AGADIR · CITÉ SALAM" }),
  turf.point(CASA, { name: "CASABLANCA · BD ANFA" }),
]);

const getPartialRoute = (progress: number) => {
  const clamped = Math.min(1, Math.max(0, progress));
  return turf.lineSliceAlong(
    ROUTE_STR,
    0,
    Math.max(0.01, ROUTE_DISTANCE * clamped),
  );
};

// 100% free OpenFreeMap liberty vector style (crisp streets, labels & 3D buildings, zero API key)
const TRAVELINO_MAP_STYLE = "https://tiles.openfreemap.org/styles/liberty";

const BRAND = {
  blue950: "#09163B",
  blue900: "#132C6E",
  blue850: "#242060",
  blue700: "#1757A8",
  blue600: "#0F69B4",
  cyan400: "#1CACE0",
  sky300: "#5BC8F2",
  sky200: "#B4E2FA",
  white: "#FFFFFF",
};

const glassCardStyle: React.CSSProperties = {
  background:
    "linear-gradient(135deg, rgba(9,22,59,0.9) 0%, rgba(19,44,110,0.84) 100%)",
  border: "2px solid rgba(91,200,242,0.58)",
  borderRadius: 28,
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  boxShadow: "0 24px 70px rgba(9,22,59,0.58), 0 0 42px rgba(28,172,224,0.24)",
  padding: "36px 40px",
  color: BRAND.white,
};

export const TravelinoAgenciesReel: React.FC<{ rawMapOnly?: boolean }> = ({
  rawMapOnly = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const containerRef = useRef<HTMLDivElement>(null);
  const { delayRender, continueRender } = useDelayRender();
  const [map, setMap] = useState<MapLibreMap | null>(null);
  const [loadingHandle] = useState(() =>
    delayRender("Loading Travelino MapLibre raster map"),
  );

  useEffect(() => {
    if (!containerRef.current) return;

    maplibregl.setWorkerUrl(
      URL.createObjectURL(
        new Blob(
          [
            `import "https://unpkg.com/maplibre-gl@${maplibregl.getVersion()}/dist/maplibre-gl-worker.mjs";`,
          ],
          { type: "text/javascript" },
        ),
      ),
    );

    const mapInstance = new maplibregl.Map({
      container: containerRef.current,
      style: TRAVELINO_MAP_STYLE,
      center: MOROCCO_CENTER,
      zoom: 6.85,
      pitch: 0,
      bearing: 0,
      interactive: false,
      attributionControl: false,
      fadeDuration: 0,
      canvasContextAttributes: { preserveDrawingBuffer: true },
    });

    mapInstance.on("load", () => {
      mapInstance.addSource("travelino-route", {
        type: "geojson",
        data: getPartialRoute(1),
      });

      mapInstance.addLayer({
        id: "route-glow",
        type: "line",
        source: "travelino-route",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": BRAND.cyan400,
          "line-width": 20,
          "line-opacity": 0.36,
          "line-blur": 9,
        },
      });

      mapInstance.addLayer({
        id: "route-core",
        type: "line",
        source: "travelino-route",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": BRAND.sky300,
          "line-width": 7,
          "line-opacity": 1,
        },
      });

      mapInstance.addSource("agency-markers", {
        type: "geojson",
        data: AGENCY_MARKERS,
      });

      mapInstance.addLayer({
        id: "agency-halo",
        type: "circle",
        source: "agency-markers",
        paint: {
          "circle-color": BRAND.cyan400,
          "circle-radius": 38,
          "circle-opacity": 0.3,
        },
      });

      mapInstance.addLayer({
        id: "agency-dot",
        type: "circle",
        source: "agency-markers",
        paint: {
          "circle-color": BRAND.cyan400,
          "circle-radius": 15,
          "circle-stroke-color": BRAND.white,
          "circle-stroke-width": 5,
        },
      });

      mapInstance.jumpTo({
        center: MOROCCO_CENTER,
        zoom: 6.85,
        pitch: 0,
        bearing: 0,
      });

      mapInstance.once("idle", () => {
        setMap(mapInstance);
        continueRender(loadingHandle);
      });
    });
  }, [continueRender, loadingHandle]);

  useEffect(() => {
    if (!map) return;
    const handle = delayRender("Updating Travelino map frame");

    const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

    let center: [number, number] = MOROCCO_CENTER;
    let zoom = 6.85;
    let pitch = 0;
    let bearing = 0;
    let routeProgress = 1;

    if (frame < 75) {
      // Scene 1: Tight Morocco overview showing Agadir & Casablanca cleanly
      routeProgress = interpolate(frame, [0, 58], [0.15, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: easeInOut,
      });
      zoom = interpolate(frame, [0, 75], [6.75, 7.05], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      center = MOROCCO_CENTER;
    } else if (frame < 120) {
      // Dive into Agadir Cité Salam
      const t = interpolate(frame, [75, 120], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: easeInOut,
      });
      center = [
        interpolate(t, [0, 1], [MOROCCO_CENTER[0], AGADIR[0]]),
        interpolate(t, [0, 1], [MOROCCO_CENTER[1], AGADIR[1] - 0.0022]),
      ];
      zoom = interpolate(t, [0, 1], [7.05, 14.5]);
      pitch = interpolate(t, [0, 1], [0, 32]);
      bearing = interpolate(t, [0, 1], [0, -10]);
      routeProgress = 1;
    } else if (frame < 265) {
      // Hold on Agadir with subtle cinematic drift
      const t = interpolate(frame, [120, 265], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      center = [AGADIR[0], AGADIR[1] - 0.0022];
      zoom = interpolate(t, [0, 1], [14.5, 15.1]);
      pitch = 32;
      bearing = interpolate(t, [0, 1], [-10, 8]);
      routeProgress = 1;
    } else if (frame < 345) {
      // Scenic climb & flight from Agadir to Casablanca
      const t = interpolate(frame, [265, 345], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: easeInOut,
      });
      const pt = turf.along(ROUTE_STR, Math.max(0.01, ROUTE_DISTANCE * t))
        .geometry.coordinates;
      center = [pt[0], pt[1]];
      zoom = interpolate(t, [0, 0.45, 1], [15.1, 6.8, 14.5]);
      pitch = interpolate(t, [0, 0.45, 1], [32, 10, 32]);
      bearing = interpolate(t, [0, 0.5, 1], [8, 0, -10]);
      routeProgress = interpolate(t, [0, 0.9], [0.05, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    } else if (frame < 465) {
      // Hold on Casablanca 96 Bd Anfa with subtle cinematic drift
      const t = interpolate(frame, [345, 465], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      center = [CASA[0], CASA[1] - 0.002];
      zoom = interpolate(t, [0, 1], [14.5, 15.2]);
      pitch = 32;
      bearing = interpolate(t, [0, 1], [-10, 10]);
      routeProgress = 1;
    } else {
      center = CASA;
      zoom = 13.8;
      pitch = 22;
      bearing = 10;
      routeProgress = 1;
    }

    const pulseRadius = 30 + Math.sin(frame * 0.22) * 14;
    const pulseOpacity = 0.25 + (Math.sin(frame * 0.22) + 1) * 0.1;

    const trace = map.getSource("travelino-route") as GeoJSONSource | undefined;
    trace?.setData(getPartialRoute(routeProgress));
    if (map.getLayer("agency-halo")) {
      map.setPaintProperty("agency-halo", "circle-radius", pulseRadius);
      map.setPaintProperty("agency-halo", "circle-opacity", pulseOpacity);
    }

    map.jumpTo({ center, zoom, pitch, bearing });
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      continueRender(handle);
    };
    const safetyTimer = setTimeout(finish, 8000);
    const checkReady = () => {
      if (finished) return;
      if (map.isStyleLoaded() && map.areTilesLoaded()) {
        clearTimeout(safetyTimer);
        finish();
      } else {
        map.once("idle", checkReady);
      }
    };
    map.once("idle", checkReady);
    map.triggerRepaint();
    return () => {
      clearTimeout(safetyTimer);
      finished = true;
    };
  }, [continueRender, delayRender, frame, map]);

  // Visible from frame 0 so Instagram/WhatsApp thumbnail is crisp!
  const introOpacity = interpolate(frame, [0, 62, 80], [1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const agadirOpacity = interpolate(frame, [108, 126, 250, 266], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const agadirY = interpolate(frame, [108, 128], [60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const flyBadgeOpacity = interpolate(
    frame,
    [275, 288, 326, 338],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const casaOpacity = interpolate(frame, [336, 354, 448, 464], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const casaY = interpolate(frame, [336, 356], [60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const outroOpacity = interpolate(frame, [458, 476], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroScale = spring({
    frame: Math.max(0, frame - 462),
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
      {/* Live MapLibre GL Raster Layer */}
      <div
        ref={containerRef}
        style={{
          position: "absolute",
          inset: 0,
          width: 1080,
          height: 1920,
        }}
      />

      {/* Cool Travelino Navy/Blue Color Grade (Zero Green) */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(9,22,59,0.58) 0%, rgba(15,105,180,0.12) 45%, rgba(9,22,59,0.72) 100%)",
          mixBlendMode: "normal",
          pointerEvents: "none",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundColor: "#0F3D8A",
          opacity: 0.16,
          mixBlendMode: "color",
          pointerEvents: "none",
        }}
      />

      {!rawMapOnly && (
        <>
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
          opacity: frame < 462 ? 1 : 0,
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
      {agadirOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 64,
            right: 64,
            bottom: 130,
            opacity: agadirOpacity,
            transform: `translateY(${agadirY}px)`,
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
      {flyBadgeOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 80,
            right: 80,
            bottom: 220,
            display: "flex",
            justifyContent: "center",
            opacity: flyBadgeOpacity,
          }}
        >
          <div
            style={{
              background:
                "linear-gradient(135deg, rgba(19,44,110,0.92) 0%, rgba(15,105,180,0.92) 100%)",
              border: "2px solid rgba(91,200,242,0.75)",
              borderRadius: 999,
              padding: "20px 44px",
              fontFamily: oswaldFont,
              color: BRAND.white,
              fontSize: 42,
              fontWeight: 700,
              letterSpacing: 2,
              boxShadow: "0 18px 50px rgba(9,22,59,0.55)",
            }}
          >
            AGADIR ⟶ CASABLANCA
          </div>
        </div>
      )}

      {/* SCENE 4: CASABLANCA AGENCY CARD */}
      {casaOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 64,
            right: 64,
            bottom: 130,
            opacity: casaOpacity,
            transform: `translateY(${casaY}px)`,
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
      {outroOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: outroOpacity,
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
            {/* Clean white badge so dark navy Travelino wordmark pops crisply */}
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

      {/* Subtle Map Attribution (Required by CARTO / OSM) */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          right: 64,
          fontSize: 20,
          color: "rgba(180,226,250,0.7)",
          fontFamily: robotoFont,
          opacity: frame < 462 ? 1 : 0,
        }}
      >
        © OpenFreeMap · © OpenStreetMap
      </div>
        </>
      )}
    </AbsoluteFill>
  );
};

# Option A — Guide Google Earth Studio (Drone 3D Réel, 100% Gratuit)

Ce guide permet d'exporter les **2 plans drone 3D réels** (`agadir-drone.mp4` et `casa-drone.mp4`) depuis **Google Earth Studio** (`https://earth.google.com/studio/`), puis de les monter automatiquement dans Remotion (`video-agences/src/TravelinoDroneReel.tsx`) avec le logo **Travelino**, les badges de repères et la voix-off **Darija**.

## Paramètres du projet (pour les 2 vidéos)

- **Format :** `1080 × 1920` (Portrait `9:16`)
- **Cadence :** `30 fps`
- **Style :** *Sans labels* (ou labels minimalistes — nos propres badges bleus Travelino s'afficheront proprement par-dessus).
- **Export :** `MP4` (ou séquence d'images -> MP4).

---

## Clip 1 — Agadir (`public/agadir-drone.mp4`, ~9 secondes)

Trajet : **Aswak Assalam / Barreau Est-Ouest → Rond-point Hay Assalam → Rue El Maader (Imm Lkheir, Bur. 13)**

| Temps | Repère | Latitude | Longitude | Altitude (m) | Tilt (Pitch) | Heading |
|---|---|---|---|---|---|---|
| `0:00` | Vue large Aswak Assalam / Barreau Est-Ouest | `30.4055` | `-9.5415` | `650` | `50°` | `235°` |
| `0:03` | Entrée / Rond-point Hay Assalam | `30.40317` | `-9.55029` | `320` | `58°` | `210°` |
| `0:06` | Place Hay Assalam (approche) | `30.40170` | `-9.54797` | `170` | `60°` | `180°` |
| `0:09` | Cité Salam — Rue El Maader, Imm Lkheir | `30.40170` | `-9.54797` | `110` | `48°` | `150°` |

> **Astuce :** Active l'option *Ease In / Ease Out* sur les keyframes dans Google Earth Studio pour un mouvement drone fluide. Placez le fichier final dans `video-agences/public/agadir-drone.mp4`.

---

## Clip 2 — Casablanca (`public/casa-drone.mp4`, ~8 secondes)

Trajet : **Twin Center / Bd Zerktouni → Boulevard d'Anfa → 96 Bd d'Anfa (Rés. Printemps d'Anfa, 9e étage, Bur. 93)**

| Temps | Repère | Latitude | Longitude | Altitude (m) | Tilt (Pitch) | Heading |
|---|---|---|---|---|---|---|
| `0:00` | Vue aérienne Twin Center / Bd Zerktouni | `33.5868` | `-7.6320` | `620` | `52°` | `320°` |
| `0:03` | Remontée vers Boulevard d'Anfa | `33.5898` | `-7.6345` | `310` | `60°` | `340°` |
| `0:06` | Approche 96 Bd d'Anfa | `33.59123` | `-7.63560` | `180` | `60°` | `10°` |
| `0:08` | Arrivée Rés. Printemps d'Anfa | `33.59123` | `-7.63560` | `120` | `48°` | `25°` |

Placez le fichier final dans `video-agences/public/casa-drone.mp4`.

---

## Option B — Google Photorealistic 3D Tiles (Automatisé)

Si vous préférez générer les plans drone 3D **automatiquement par code** sans Google Earth Studio, ajoutez `GOOGLE_MAPS_API_KEY` (avec **Map Tiles API** activée) via le coffre sécurisé de la session. Nous pourrons alors piloter directement les tuiles 3D photoréalistes Google dans CesiumJS / Remotion avec les mêmes repères GPS ci-dessus.

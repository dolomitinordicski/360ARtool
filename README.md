# E-DNS Segment Locator & Narrative Manager
### Dolomiti NordicSki &bull; Official Proprietary Software

This application is the official interactive **E-DNS Segment Locator & Video Narrative Manager**, designed to manage, segment, and localize cross-country skiing track footage (accelerated at 6x) across the 10 core tracks of the **Dolomiti NordicSki (DNS)** network.

---

## 🔒 Proprietary & Copyright Notice
**Copyright © 2026 Dolomiti NordicSki. All rights reserved.**

This software, its design, user experience layout, data structure, and the underlying **Strada B video narrative segmentation methodology** are the exclusive proprietary property of Dolomiti NordicSki. 

No part of this application, its source code, or the conceptual model of translating live-action cross-country ski footage into localized interactive hotspot maps may be copied, redistributed, modified, or reverse-engineered without the prior express written consent of Dolomiti NordicSki.

---

## 🚀 Core Features

1. **Multilingual Interface (German & Italian)**
   - Native toggle for language preferences with a German-first localization priority.
   - Comprehensive multi-language export capabilities supporting **German (DE)**, **Italian (IT)**, and **English (EN)** for all tracks, notes, and segments.

2. **6x Video Segmentation Timeline**
   - Precise playback syncing for each mapped track segment.
   - Live video preview frames integrated into track selectors using real-time YouTube video thumbnail endpoints.

3. **Interactive 360° Hotspots**
   - Immersive 360-degree panorama viewer linkages (via Panoee) tied to specific temporal coordinates in the video.
   - Two-level hierarchical information structure: *Level 1* (immediate bulleted takeaways) and *Detailed Deep Dive* (in-depth geological, cultural, and historical insights).

4. **Dynamic Segment Management**
   - **Interactive Drag & Drop**: Reorder segment priority and hierarchy directly in the timeline list using standard HTML5 drag-and-drop.
   - **Create & Delete**: Dynamically append new segments or remove outdated ones on-the-fly.
   - **Real-Time Synchronized Editing**: Multi-language content editing with instant state reflection.

5. **Robust JSON Import/Export Engine**
   - Export single tracks or the entire 10-track network into a unified standard JSON schema.
   - Import JSON files with support for newly appended segments, automatic validation, and merging.

6. **Version Control & Change Logbook**
   - Automated "Last Update" tracking on the dashboard and inside the JSON schema.
   - Integrated **Logbook (Registro delle Modifiche)** allowing developers and organizers to log who did what, ensuring absolute traceablity of modifications.

---

## 🛠️ Tech Stack & Setup

- **Framework**: React 18+ with Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Motion

### Running the App Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

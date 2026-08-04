import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { MapPin, Navigation, Compass, Layers, Info, Copy, Check, Eye, Play, Sparkles, Snowflake, Upload, Trash2, Globe, Mountain, Cloud, CloudCheck, Loader2 } from 'lucide-react';
import { Segment, Hotspot } from '../types';
import { subscribeToUserGpx, saveUserGpxToFirestore, deleteUserGpxFromFirestore, optimizeGpxPoints, UserUploadedGpxDoc } from '../lib/firebase';

export interface UserUploadedGpx {
  id: string;
  name: string;
  points: { lat: number; lon: number; ele: number }[];
  distanceKm: number;
  eleGain: number;
  color: string;
  trackId?: string;
  createdAt?: string;
}

interface OpenStreetMapViewerProps {
  trackName: string;
  trackId?: string;
  gpxPoints: { lat: number; lon: number; ele: number }[];
  segments?: Segment[];
  hotspots?: Hotspot[];
  uiLang: 'DE' | 'IT' | 'EN';
  onSelectSegment?: (segmentId: string) => void;
  onSelectHotspot?: (hotspotId: string) => void;
  onAssignCoordinates?: (lat: number, lon: number) => void;
}

const PALETTE_COLORS = ['#f97316', '#ef4444', '#10b981', '#ec4899', '#8b5cf6', '#06b6d4'];

/** Haversine distance calculator */
function calcGpxStats(points: { lat: number; lon: number; ele: number }[]) {
  let totalDist = 0;
  let eleGain = 0;
  let minEle = Infinity;
  let maxEle = -Infinity;

  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    if (p.ele < minEle) minEle = p.ele;
    if (p.ele > maxEle) maxEle = p.ele;

    if (i > 0) {
      const prev = points[i - 1];
      const R = 6371; // km
      const dLat = ((p.lat - prev.lat) * Math.PI) / 180;
      const dLon = ((p.lon - prev.lon) * Math.PI) / 180;
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((prev.lat * Math.PI) / 180) *
          Math.cos((p.lat * Math.PI) / 180) *
          Math.sin(dLon / 2) *
          Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      totalDist += R * c;

      const dEle = p.ele - prev.ele;
      if (dEle > 0) eleGain += dEle;
    }
  }

  return {
    distanceKm: parseFloat(totalDist.toFixed(2)),
    eleGain: Math.round(eleGain),
    minEle: Math.round(minEle === Infinity ? 0 : minEle),
    maxEle: Math.round(maxEle === -Infinity ? 0 : maxEle),
  };
}

export const OpenStreetMapViewer: React.FC<OpenStreetMapViewerProps> = ({
  trackName,
  trackId,
  gpxPoints = [],
  segments = [],
  hotspots = [],
  uiLang,
  onSelectSegment,
  onSelectHotspot,
  onAssignCoordinates,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [mapType, setMapType] = useState<'winter' | 'osm' | 'topo' | 'satellite'>('winter');
  const [clickedCoords, setClickedCoords] = useState<{ lat: number; lon: number; ele?: number } | null>(null);
  const [copiedCoords, setCopiedCoords] = useState<boolean>(false);
  const [activeContentFilter, setActiveContentFilter] = useState<'all' | 'segments' | 'hotspots'>('all');

  // Custom User Uploaded GPX files with localStorage & Firebase dual persistence
  const [uploadedGpxList, setUploadedGpxList] = useState<UserUploadedGpx[]>(() => {
    try {
      const saved = localStorage.getItem('dolomiti_user_gpx_tracks_v3');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [isUploadingToFirebase, setIsUploadingToFirebase] = useState<boolean>(false);
  const [isCloudSyncing, setIsCloudSyncing] = useState<boolean>(true);
  const [uploadSuccessMessage, setUploadSuccessMessage] = useState<string | null>(null);

  // Sync uploadedGpxList to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('dolomiti_user_gpx_tracks_v3', JSON.stringify(uploadedGpxList));
    } catch (e) {
      console.warn('Could not save GPX list to localStorage:', e);
    }
  }, [uploadedGpxList]);

  // Filter GPX tracks specific to the active pista (trackId)
  const visibleGpxList = trackId
    ? uploadedGpxList.filter((u) => u.trackId === trackId)
    : uploadedGpxList;

  // Subscribe to real-time user GPX updates from Firebase Firestore
  useEffect(() => {
    setIsCloudSyncing(true);
    const unsubscribe = subscribeToUserGpx(
      (gpxDocs) => {
        if (gpxDocs && gpxDocs.length > 0) {
          setUploadedGpxList((prevLocal) => {
            const map = new Map<string, UserUploadedGpx>();
            prevLocal.forEach((item) => map.set(item.id, item));
            gpxDocs.forEach((doc) => map.set(doc.id, doc));
            return Array.from(map.values());
          });
        }
        setIsCloudSyncing(false);
      },
      (err) => {
        console.warn('Firebase user GPX sync error:', err);
        setIsCloudSyncing(false);
      }
    );
    return () => unsubscribe();
  }, []);

  // Initialize Leaflet map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const defaultCenter: [number, number] = gpxPoints.length > 0 
        ? [gpxPoints[0].lat, gpxPoints[0].lon]
        : [46.843, 12.250];

      const map = L.map(mapContainerRef.current, {
        center: defaultCenter,
        zoom: 13,
        zoomControl: true,
      });

      mapInstanceRef.current = map;
      layerGroupRef.current = L.layerGroup().addTo(map);

      map.on('click', (e: L.LeafletMouseEvent) => {
        const { lat, lng } = e.latlng;
        let closestEle: number | undefined;

        // Search closest point in track or uploaded tracks
        const allPts = [...gpxPoints, ...uploadedGpxList.flatMap(u => u.points)];
        if (allPts.length > 0) {
          let minDist = Infinity;
          for (const pt of allPts) {
            const d = Math.hypot(pt.lat - lat, pt.lon - lng);
            if (d < minDist) {
              minDist = d;
              closestEle = pt.ele;
            }
          }
        }

        setClickedCoords({
          lat: parseFloat(lat.toFixed(6)),
          lon: parseFloat(lng.toFixed(6)),
          ele: closestEle ? Math.round(closestEle) : undefined,
        });
      });
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update map tiles & overlay elements
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Remove old tile layers
    map.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        map.removeLayer(layer);
      }
    });

    // 1. Select Base Map Tile URL
    let tileUrl = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
    let attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

    if (mapType === 'winter') {
      // CARTO Voyager + OpenSnowMap
      tileUrl = 'https://a.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
      attribution = '&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://www.opensnowmap.org">OpenSnowMap</a>';
    } else if (mapType === 'topo') {
      // Esri World Topo Map (Reliable & fast)
      tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}';
      attribution = 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, TomTom, Intermap, iPC, USGS, FAO, NPS, NRCAN, GeoBase';
    } else if (mapType === 'satellite') {
      // Esri World Imagery
      tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
      attribution = 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community';
    }

    L.tileLayer(tileUrl, {
      maxZoom: 18,
      attribution,
    }).addTo(map);

    // 2. OpenSnowMap Pistes Overlay for Winter Mode
    if (mapType === 'winter') {
      const pistesLayer = L.tileLayer('https://tiles.opensnowmap.org/pistes/{z}/{x}/{y}.png', {
        maxZoom: 18,
        opacity: 0.85,
        attribution: '&copy; <a href="https://www.opensnowmap.org">OpenSnowMap</a>',
      });
      pistesLayer.addTo(map);
    }

    // 3. Clear vector layer group and redraw GPX lines & markers
    if (layerGroupRef.current) {
      layerGroupRef.current.clearLayers();

      const allBoundsLatLngs: [number, number][] = [];

      // A. Official Track Polyline
      if (gpxPoints.length > 0) {
        const latLngs: [number, number][] = gpxPoints.map((p) => [p.lat, p.lon]);
        allBoundsLatLngs.push(...latLngs);

        // Outer glow/shadow line
        const shadowLine = L.polyline(latLngs, {
          color: mapType === 'satellite' ? '#ffffff' : '#083845',
          weight: 7,
          opacity: 0.75,
        });
        layerGroupRef.current.addLayer(shadowLine);

        // Primary track line
        const trackLine = L.polyline(latLngs, {
          color: mapType === 'winter' ? '#0284c7' : '#0D4D5E',
          weight: 4,
          opacity: 0.95,
        });
        layerGroupRef.current.addLayer(trackLine);

        // Start / Finish Markers
        const startPt = gpxPoints[0];
        const startIcon = L.divIcon({
          className: 'custom-map-icon',
          html: `<div style="background:#0D4D5E; color:white; border:2px solid white; font-weight:bold; font-size:10px; border-radius:12px; padding:2px 6px; box-shadow:0 2px 6px rgba(0,0,0,0.3);">START</div>`,
          iconSize: [50, 20],
          iconAnchor: [25, 10],
        });
        layerGroupRef.current.addLayer(
          L.marker([startPt.lat, startPt.lon], { icon: startIcon })
            .bindPopup(`<b>Start ${trackName}</b><br/>Altitudine: ${Math.round(startPt.ele)}m`)
        );

        const endPt = gpxPoints[gpxPoints.length - 1];
        const endIcon = L.divIcon({
          className: 'custom-map-icon',
          html: `<div style="background:#417483; color:white; border:2px solid white; font-weight:bold; font-size:10px; border-radius:12px; padding:2px 6px; box-shadow:0 2px 6px rgba(0,0,0,0.3);">FINISH</div>`,
          iconSize: [50, 20],
          iconAnchor: [25, 10],
        });
        layerGroupRef.current.addLayer(
          L.marker([endPt.lat, endPt.lon], { icon: endIcon })
            .bindPopup(`<b>Arrivo ${trackName}</b><br/>Altitudine: ${Math.round(endPt.ele)}m`)
        );
      }

      // B. Render User Uploaded Custom GPX Tracks
      visibleGpxList.forEach((userGpx) => {
        if (userGpx.points.length > 0) {
          const uLatLngs: [number, number][] = userGpx.points.map((p) => [p.lat, p.lon]);
          allBoundsLatLngs.push(...uLatLngs);

          // Glowing casing
          const userCasing = L.polyline(uLatLngs, {
            color: '#ffffff',
            weight: 8,
            opacity: 0.9,
          });
          layerGroupRef.current?.addLayer(userCasing);

          // User track line
          const userPolyline = L.polyline(uLatLngs, {
            color: userGpx.color,
            weight: 5,
            opacity: 1.0,
          });
          layerGroupRef.current?.addLayer(userPolyline);

          // User track label marker
          const midIdx = Math.floor(userGpx.points.length / 2);
          const midPt = userGpx.points[midIdx];
          if (midPt) {
            const uIcon = L.divIcon({
              className: 'custom-map-icon',
              html: `<div style="background:${userGpx.color}; color:white; border:2px solid white; font-weight:bold; font-size:11px; border-radius:12px; padding:3px 8px; box-shadow:0 2px 8px rgba(0,0,0,0.4); white-space:nowrap;">
                      📍 ${userGpx.name} (${userGpx.distanceKm}km)
                     </div>`,
              iconSize: [120, 24],
              iconAnchor: [60, 12],
            });

            const uMarker = L.marker([midPt.lat, midPt.lon], { icon: uIcon });
            uMarker.bindPopup(`
              <div style="font-family:sans-serif; font-size:11px;">
                <b style="color:${userGpx.color}">${userGpx.name} (File GPX Caricato)</b><br/>
                Distanza: <strong>${userGpx.distanceKm} km</strong><br/>
                Dislivello +: <strong>+${userGpx.eleGain} m</strong>
              </div>
            `);
            layerGroupRef.current?.addLayer(uMarker);
          }
        }
      });

      // Fit map bounds to encompass all loaded tracks
      if (allBoundsLatLngs.length > 0) {
        const bounds = L.latLngBounds(allBoundsLatLngs);
        map.fitBounds(bounds, { padding: [40, 40] });
      }

      // C. Video Segments Markers
      if (activeContentFilter !== 'hotspots' && segments.length > 0) {
        segments.forEach((seg, idx) => {
          let lat = seg.lat;
          let lon = seg.lon;

          if ((!lat || !lon) && gpxPoints.length > 0) {
            const ratio = (idx + 1) / (segments.length + 1);
            const ptIdx = Math.floor(ratio * (gpxPoints.length - 1));
            const pt = gpxPoints[ptIdx];
            if (pt) {
              lat = pt.lat;
              lon = pt.lon;
            }
          }

          if (lat && lon) {
            const label = uiLang === 'DE' ? (seg.label_de || seg.label) : (seg.label_it || seg.label);
            const segIcon = L.divIcon({
              className: 'custom-map-icon',
              html: `<div style="background:#2563eb; color:white; border:2px solid white; border-radius:50%; width:24px; height:24px; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:11px; box-shadow:0 2px 8px rgba(37,99,235,0.4); cursor:pointer;" title="${label}">
                      ${idx + 1}
                     </div>`,
              iconSize: [24, 24],
              iconAnchor: [12, 12],
            });

            const marker = L.marker([lat, lon], { icon: segIcon });
            marker.bindPopup(`
              <div style="font-family:sans-serif; max-width:200px;">
                <span style="font-size:9px; font-weight:bold; text-transform:uppercase; color:#2563eb; background:#dbeafe; padding:2px 6px; border-radius:4px;">Segmento Video #${idx + 1}</span>
                <h4 style="font-size:12px; font-weight:bold; margin:4px 0; color:#0f172a;">${label}</h4>
                <button id="btn-seg-${seg.segment_id}" style="margin-top:6px; background:#2563eb; color:white; border:none; border-radius:6px; padding:4px 8px; font-size:11px; font-weight:bold; cursor:pointer; width:100%;">
                  ▶ Vai al Minuto Video
                </button>
              </div>
            `);

            marker.on('popupopen', () => {
              const btn = document.getElementById(`btn-seg-${seg.segment_id}`);
              if (btn && onSelectSegment) {
                btn.onclick = () => onSelectSegment(seg.segment_id);
              }
            });

            layerGroupRef.current?.addLayer(marker);
          }
        });
      }

      // D. 360° Hotspots Markers
      if (activeContentFilter !== 'segments' && hotspots.length > 0) {
        hotspots.forEach((hs, idx) => {
          let lat = hs.lat;
          let lon = hs.lon;

          if ((!lat || !lon) && gpxPoints.length > 0) {
            const ratio = (idx + 0.5) / (hotspots.length + 1);
            const ptIdx = Math.floor(ratio * (gpxPoints.length - 1));
            const pt = gpxPoints[ptIdx];
            if (pt) {
              lat = pt.lat;
              lon = pt.lon;
            }
          }

          if (lat && lon) {
            const name = uiLang === 'DE' ? (hs.name_de || hs.name) : (hs.name_it || hs.name);
            const hsIcon = L.divIcon({
              className: 'custom-map-icon',
              html: `<div style="background:#7c3aed; color:white; border:2px solid white; border-radius:50%; width:24px; height:24px; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:10px; box-shadow:0 2px 8px rgba(124,58,237,0.4); cursor:pointer;" title="${name}">
                      360°
                     </div>`,
              iconSize: [24, 24],
              iconAnchor: [12, 12],
            });

            const marker = L.marker([lat, lon], { icon: hsIcon });
            marker.bindPopup(`
              <div style="font-family:sans-serif; max-width:200px;">
                <span style="font-size:9px; font-weight:bold; text-transform:uppercase; color:#7c3aed; background:#f3e8ff; padding:2px 6px; border-radius:4px;">Panorama 360°</span>
                <h4 style="font-size:12px; font-weight:bold; margin:4px 0; color:#0f172a;">${name}</h4>
                <button id="btn-hs-${hs.id}" style="margin-top:6px; background:#7c3aed; color:white; border:none; border-radius:6px; padding:4px 8px; font-size:11px; font-weight:bold; cursor:pointer; width:100%;">
                  🌐 Apri Panorama 360°
                </button>
              </div>
            `);

            marker.on('popupopen', () => {
              const btn = document.getElementById(`btn-hs-${hs.id}`);
              if (btn && onSelectHotspot) {
                btn.onclick = () => onSelectHotspot(hs.id);
              }
            });

            layerGroupRef.current?.addLayer(marker);
          }
        });
      }

      // E. Clicked Location Marker
      if (clickedCoords) {
        const pinIcon = L.divIcon({
          className: 'custom-map-icon',
          html: `<div style="background:#ef4444; color:white; border:2px solid white; border-radius:50%; width:20px; height:20px; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 8px rgba(239,68,68,0.6);">
                  <div style="width:8px; height:8px; background:white; border-radius:50%;"></div>
                 </div>`,
          iconSize: [20, 20],
          iconAnchor: [10, 10],
        });

        const clickMarker = L.marker([clickedCoords.lat, clickedCoords.lon], { icon: pinIcon })
          .bindPopup(`
            <div style="font-family:sans-serif; font-size:11px;">
              <b>Posizione Selezionata sulla Mappa</b><br/>
              LAT: ${clickedCoords.lat}<br/>
              LON: ${clickedCoords.lon}<br/>
              ${clickedCoords.ele ? `Altitudine: ${clickedCoords.ele}m` : ''}
            </div>
          `);
        layerGroupRef.current.addLayer(clickMarker);
      }
    }
  }, [mapType, gpxPoints, visibleGpxList, segments, hotspots, activeContentFilter, clickedCoords]);

  // Handle local GPX file upload and persist to Firebase Firestore
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploadingToFirebase(true);

    try {
      const fileArray: File[] = Array.from(files);
      for (const file of fileArray) {
        const xmlText = await file.text();
        if (!xmlText) continue;

        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
        let trkpts = Array.from(xmlDoc.getElementsByTagName('trkpt'));
        if (trkpts.length === 0) {
          trkpts = Array.from(xmlDoc.getElementsByTagName('wpt'));
        }

        if (trkpts.length === 0) {
          alert(`Nessun punto GPX valido trovato nel file ${file.name}`);
          continue;
        }

        const parsedPoints = trkpts.map((pt) => {
          const lat = parseFloat(pt.getAttribute('lat') || '0');
          const lon = parseFloat(pt.getAttribute('lon') || '0');
          const eleNode = pt.getElementsByTagName('ele')[0];
          const ele = eleNode ? parseFloat(eleNode.textContent || '0') : 0;
          return { lat, lon, ele };
        });

        const stats = calcGpxStats(parsedPoints);
        const optimizedPoints = optimizeGpxPoints(parsedPoints, 500);
        const color = PALETTE_COLORS[uploadedGpxList.length % PALETTE_COLORS.length];

        const newGpxTrack: UserUploadedGpx = {
          id: 'gpx_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
          name: file.name.replace(/\.gpx$/i, ''),
          points: optimizedPoints,
          distanceKm: stats.distanceKm,
          eleGain: stats.eleGain,
          color,
          trackId: trackId || 'default',
          createdAt: new Date().toISOString(),
        };

        // 1. Save locally to state & localStorage
        setUploadedGpxList((prev) => {
          const updated = [newGpxTrack, ...prev.filter((item) => item.id !== newGpxTrack.id)];
          try {
            localStorage.setItem('dolomiti_user_gpx_tracks_v3', JSON.stringify(updated));
          } catch (e) {
            console.warn('LocalStorage save warning:', e);
          }
          return updated;
        });

        // 2. Persist to Firebase in background
        saveUserGpxToFirestore(newGpxTrack)
          .then(() => {
            setUploadSuccessMessage(`GPX "${newGpxTrack.name}" salvato su Firebase e sincronizzato!`);
            setTimeout(() => setUploadSuccessMessage(null), 4000);
          })
          .catch((firebaseErr) => {
            console.warn("Firebase save background warning:", firebaseErr);
            setUploadSuccessMessage(`GPX "${newGpxTrack.name}" salvato in locale!`);
            setTimeout(() => setUploadSuccessMessage(null), 4000);
          });
      }
    } catch (err) {
      console.error('Error parsing or saving uploaded GPX file:', err);
      alert('Errore nel caricamento del file GPX.');
    } finally {
      setIsUploadingToFirebase(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemoveUploadedGpx = async (id: string) => {
    setUploadedGpxList((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      try {
        localStorage.setItem('dolomiti_user_gpx_tracks_v3', JSON.stringify(updated));
      } catch (e) {
        console.warn('LocalStorage save warning:', e);
      }
      return updated;
    });
    try {
      await deleteUserGpxFromFirestore(id);
    } catch (err) {
      console.error('Error removing GPX from Firestore:', err);
    }
  };

  const handleCopyCoords = () => {
    if (!clickedCoords) return;
    const str = `${clickedCoords.lat}, ${clickedCoords.lon}`;
    navigator.clipboard.writeText(str);
    setCopiedCoords(true);
    setTimeout(() => setCopiedCoords(false), 2000);
  };

  return (
    <div className="space-y-3 font-sans">
      {/* Top Map Base Toolbar & File Upload Button */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FAFBFB] p-2.5 rounded-xl border border-[#417483]/20">
        {/* Base Map Selectors */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setMapType('winter')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              mapType === 'winter'
                ? 'bg-gradient-to-r from-sky-600 to-cyan-700 text-white shadow-md shadow-sky-500/20 border border-sky-400'
                : 'bg-white text-[#0D4D5E] hover:bg-slate-50 border border-[#417483]/20'
            }`}
          >
            <Snowflake className="w-3.5 h-3.5 text-cyan-200" />
            <span>{uiLang === 'DE' ? 'Winterkarte (OpenSnowMap)' : 'Invernale (OpenSnowMap)'}</span>
          </button>

          <button
            onClick={() => setMapType('osm')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              mapType === 'osm'
                ? 'bg-[#0D4D5E] text-white shadow-sm'
                : 'bg-white text-[#0D4D5E] hover:bg-slate-50 border border-[#417483]/20'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-[#AAD0D1]" />
            <span>OpenStreetMap</span>
          </button>

          <button
            onClick={() => setMapType('topo')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              mapType === 'topo'
                ? 'bg-[#0D4D5E] text-white shadow-sm'
                : 'bg-white text-[#0D4D5E] hover:bg-slate-50 border border-[#417483]/20'
            }`}
          >
            <Mountain className="w-3.5 h-3.5 text-[#AAD0D1]" />
            <span>Topografica 2D</span>
          </button>

          <button
            onClick={() => setMapType('satellite')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              mapType === 'satellite'
                ? 'bg-[#0D4D5E] text-white shadow-sm'
                : 'bg-white text-[#0D4D5E] hover:bg-slate-50 border border-[#417483]/20'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-[#AAD0D1]" />
            <span>Satellitare HD</span>
          </button>
        </div>

        {/* Direct Upload GPX Button */}
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".gpx,.xml"
            multiple
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploadingToFirebase}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition-all flex items-center gap-1.5 shadow-sm disabled:opacity-50"
            title="Carica il tuo file GPX e salvalo automaticamente su Firebase Cloud"
          >
            {isUploadingToFirebase ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
            ) : (
              <Upload className="w-3.5 h-3.5 text-white" />
            )}
            <span>
              {isUploadingToFirebase
                ? 'Salvataggio su Firebase...'
                : uiLang === 'DE'
                ? 'Eigene GPX Hochladen & Speichern'
                : 'Carica GPX su Firebase'}
            </span>
          </button>
        </div>
      </div>

      {/* Upload Success Alert */}
      {uploadSuccessMessage && (
        <div className="bg-emerald-100 border border-emerald-300 text-emerald-800 px-3 py-2 rounded-xl text-xs flex items-center gap-2 animate-fadeIn">
          <CloudCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">{uploadSuccessMessage}</span>
        </div>
      )}

      {/* User Uploaded Tracks Panel for Active Pista */}
      {visibleGpxList.length > 0 && (
        <div className="bg-emerald-50/80 border border-emerald-200 p-2.5 rounded-xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-emerald-900 uppercase tracking-wider flex items-center gap-1.5">
              <Cloud className="w-3.5 h-3.5 text-emerald-700" />
              <span>
                {uiLang === 'DE'
                  ? `Hochgeladene GPX-Trassen für "${trackName}"`
                  : `Tracce GPX Salvate su Firebase per "${trackName}"`} ({visibleGpxList.length})
              </span>
            </span>
            <span className="text-[10px] text-emerald-700 font-medium flex items-center gap-1 bg-emerald-100/70 px-2 py-0.5 rounded-md">
              <CloudCheck className="w-3 h-3 text-emerald-600" />
              Sincronizzazione Cloud
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {visibleGpxList.map((u) => (
              <div
                key={u.id}
                className="bg-white border border-emerald-200 px-3 py-1.5 rounded-lg text-xs flex items-center gap-2 shadow-xs hover:border-emerald-300 transition-colors"
              >
                <div
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: u.color }}
                />
                <span className="font-bold text-slate-800 truncate max-w-[150px]">{u.name}</span>
                <span className="text-[11px] font-mono text-slate-500">({u.distanceKm} km, +{u.eleGain}m)</span>
                <span className="text-[9px] text-emerald-600 font-medium bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100 flex items-center gap-0.5">
                  <Cloud className="w-2.5 h-2.5" /> Firebase
                </span>
                <button
                  onClick={() => handleRemoveUploadedGpx(u.id)}
                  className="text-slate-400 hover:text-red-600 p-0.5 rounded transition-colors ml-1"
                  title="Elimina traccia da Firebase"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Map Canvas */}
      <div className="relative rounded-xl overflow-hidden border border-[#417483]/30 shadow-inner bg-slate-100">
        <div ref={mapContainerRef} className="w-full h-[460px] z-0" />

        {/* Helper Overlay Hint */}
        <div className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#417483]/20 text-[11px] text-[#0D4D5E] font-medium shadow-md flex items-center gap-1.5 pointer-events-none">
          <Sparkles className="w-3.5 h-3.5 text-[#417483]" />
          <span>{uiLang === 'DE' ? 'Klicken Sie auf die Karte, um Koordinaten zu bestimmen' : 'Clicca sulla mappa per individuare punti e coordinate'}</span>
        </div>
      </div>

      {/* Coordinate Inspector Panel */}
      {clickedCoords && (
        <div className="p-3 bg-[#FAFBFB] rounded-xl border border-[#0D4D5E]/30 flex flex-wrap items-center justify-between gap-2 text-xs animate-fadeIn">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-red-100 text-red-600 rounded-lg">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-[#0D4D5E] block text-[11px]">
                {uiLang === 'DE' ? 'Ausgewählter Punkt auf der Karte' : 'Punto Selezionato sulla Pista'}
              </span>
              <span className="font-mono text-slate-600 text-[11px]">
                LAT: <strong className="text-[#0D4D5E]">{clickedCoords.lat}</strong> &bull; LON: <strong className="text-[#0D4D5E]">{clickedCoords.lon}</strong>
                {clickedCoords.ele && <> &bull; ALT: <strong className="text-[#0D4D5E]">{clickedCoords.ele}m</strong></>}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyCoords}
              className="bg-white hover:bg-slate-50 text-[#0D4D5E] border border-[#417483]/30 px-3 py-1.5 rounded-lg font-bold text-xs transition-all flex items-center gap-1 shadow-xs"
            >
              {copiedCoords ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">{uiLang === 'DE' ? 'Kopiert!' : 'Copiato!'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#417483]" />
                  <span>{uiLang === 'DE' ? 'Koordinaten kopieren' : 'Copia GPS'}</span>
                </>
              )}
            </button>

            {onAssignCoordinates && (
              <button
                onClick={() => onAssignCoordinates(clickedCoords.lat, clickedCoords.lon)}
                className="bg-[#0D4D5E] hover:bg-[#417483] text-white px-3 py-1.5 rounded-lg font-bold text-xs transition-all flex items-center gap-1 shadow-xs"
              >
                <Navigation className="w-3.5 h-3.5 text-[#AAD0D1]" />
                <span>{uiLang === 'DE' ? 'Inhalt zuweisen' : 'Assegna a Contenuto'}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};


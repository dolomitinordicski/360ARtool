import React, { useState, useEffect } from 'react';
import { Map, ExternalLink, Copy, Check, Eye, EyeOff, Plus, Trash2, Compass, Download, Activity, ArrowUpRight, ArrowDownRight, Mountain, Globe, Layers } from 'lucide-react';
import { OpenStreetMapViewer } from './OpenStreetMapViewer';
import { Segment, Hotspot } from '../types';

interface GpxMapViewerProps {
  gpxUrls: string[];
  trackName: string;
  trackId?: string;
  uiLang: 'DE' | 'IT' | 'EN';
  segments?: Segment[];
  hotspots?: Hotspot[];
  onUpdateGpxUrls?: (urls: string[]) => void;
  onSelectSegment?: (segmentId: string) => void;
  onSelectHotspot?: (hotspotId: string) => void;
  onAssignCoordinates?: (lat: number, lon: number) => void;
}

interface GpxTrackPoint {
  lat: number;
  lon: number;
  ele: number;
  time?: string;
}

interface TrackStats {
  distanceKm: number;
  eleGain: number;
  eleLoss: number;
  minEle: number;
  maxEle: number;
  points: GpxTrackPoint[];
}

function resolveAssetUrl(url: string): string {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  const cleanPath = url.startsWith('/') ? url.slice(1) : url;
  const baseUrl = (((import.meta as any).env?.BASE_URL) || './').replace(/\/$/, '');
  return `${baseUrl}/${cleanPath}`;
}

/** Helper to extract Google Drive File ID */
function getGoogleDriveFileId(url: string): string | null {
  const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
}

/** Format URL for iframe embedding */
function formatEmbedUrl(url: string): string {
  const driveId = getGoogleDriveFileId(url);
  if (driveId) {
    return `https://drive.google.com/file/d/${driveId}/preview`;
  }
  return url;
}

/** Format URL for direct downloading */
function formatDownloadUrl(url: string): string {
  const driveId = getGoogleDriveFileId(url);
  if (driveId) {
    return `https://drive.google.com/uc?export=download&id=${driveId}`;
  }
  return url;
}

export const GpxMapViewer: React.FC<GpxMapViewerProps> = ({
  gpxUrls = [],
  trackName,
  trackId,
  uiLang,
  segments = [],
  hotspots = [],
  onUpdateGpxUrls,
  onSelectSegment,
  onSelectHotspot,
  onAssignCoordinates,
}) => {
  const [activeViewMode, setActiveViewMode] = useState<'official' | 'osm'>('osm');
  const [selectedMapIndex, setSelectedMapIndex] = useState<number>(0);
  const [showEmbed, setShowEmbed] = useState<boolean>(true);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [newUrlInput, setNewUrlInput] = useState<string>('');
  const [isEditing, setIsEditing] = useState<boolean>(false);

  // GPX Parsing state
  const [parsedStats, setParsedStats] = useState<TrackStats | null>(null);
  const [loadingGpx, setLoadingGpx] = useState<boolean>(false);
  const [hoverPoint, setHoverPoint] = useState<GpxTrackPoint | null>(null);

  const activeUrl = gpxUrls[selectedMapIndex] || gpxUrls[0] || '';
  const isGoogleDrive = !!getGoogleDriveFileId(activeUrl);
  const embedUrl = formatEmbedUrl(activeUrl);
  const downloadUrl = formatDownloadUrl(activeUrl);

  // Fetch and parse GPX data when gpxUrls or activeUrl changes
  useEffect(() => {
    if (!gpxUrls || gpxUrls.length === 0) {
      setParsedStats(null);
      return;
    }

    // Build prioritized list of candidate fetch URLs
    const candidateUrls: string[] = [];
    
    // First: check current activeUrl
    if (activeUrl) {
      const driveId = getGoogleDriveFileId(activeUrl);
      if (driveId) {
        candidateUrls.push(`https://drive.google.com/uc?export=download&id=${driveId}`);
      } else {
        candidateUrls.push(resolveAssetUrl(activeUrl));
      }
    }

    // Second: check all other gpxUrls
    gpxUrls.forEach((url) => {
      const driveId = getGoogleDriveFileId(url);
      const formatted = driveId
        ? `https://drive.google.com/uc?export=download&id=${driveId}`
        : resolveAssetUrl(url);
      if (!candidateUrls.includes(formatted)) {
        candidateUrls.push(formatted);
      }
    });

    let isMounted = true;
    setLoadingGpx(true);

    const tryFetchCandidate = async (index: number) => {
      if (index >= candidateUrls.length) {
        if (isMounted) {
          setParsedStats(null);
          setLoadingGpx(false);
        }
        return;
      }

      const urlToTry = candidateUrls[index];
      try {
        const res = await fetch(urlToTry);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const xmlText = await res.text();
        
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
        const trkpts = xmlDoc.getElementsByTagName('trkpt');

        if (trkpts.length === 0) {
          // Try next candidate
          tryFetchCandidate(index + 1);
          return;
        }

        const points: GpxTrackPoint[] = [];
        let minEle = Infinity;
        let maxEle = -Infinity;

        for (let i = 0; i < trkpts.length; i++) {
          const pt = trkpts[i];
          const lat = parseFloat(pt.getAttribute('lat') || '0');
          const lon = parseFloat(pt.getAttribute('lon') || '0');
          const eleNode = pt.getElementsByTagName('ele')[0];
          const ele = eleNode ? parseFloat(eleNode.textContent || '0') : 0;

          if (ele < minEle) minEle = ele;
          if (ele > maxEle) maxEle = ele;

          points.push({ lat, lon, ele });
        }

        let totalDist = 0;
        let eleGain = 0;
        let eleLoss = 0;

        for (let i = 1; i < points.length; i++) {
          const p1 = points[i - 1];
          const p2 = points[i];

          const R = 6371; // km
          const dLat = ((p2.lat - p1.lat) * Math.PI) / 180;
          const dLon = ((p2.lon - p1.lon) * Math.PI) / 180;
          const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos((p1.lat * Math.PI) / 180) *
              Math.cos((p2.lat * Math.PI) / 180) *
              Math.sin(dLon / 2) *
              Math.sin(dLon / 2);
          const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
          const dist = R * c;
          totalDist += dist;

          const dEle = p2.ele - p1.ele;
          if (dEle > 0) eleGain += dEle;
          else eleLoss += Math.abs(dEle);
        }

        if (isMounted) {
          setParsedStats({
            distanceKm: parseFloat(totalDist.toFixed(2)),
            eleGain: Math.round(eleGain),
            eleLoss: Math.round(eleLoss),
            minEle: Math.round(minEle === Infinity ? 0 : minEle),
            maxEle: Math.round(maxEle === -Infinity ? 0 : maxEle),
            points,
          });
          setLoadingGpx(false);
        }
      } catch (err) {
        console.warn(`Could not fetch GPX candidate #${index} (${urlToTry}):`, err);
        tryFetchCandidate(index + 1);
      }
    };

    tryFetchCandidate(0);

    return () => {
      isMounted = false;
    };
  }, [activeUrl, gpxUrls]);

  const handleCopyUrl = (url: string, index: number) => {
    navigator.clipboard.writeText(url);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleAddUrl = () => {
    if (!newUrlInput.trim()) return;
    const updated = [...gpxUrls, newUrlInput.trim()];
    if (onUpdateGpxUrls) {
      onUpdateGpxUrls(updated);
    }
    setNewUrlInput('');
  };

  const handleRemoveUrl = (indexToRemove: number) => {
    const updated = gpxUrls.filter((_, idx) => idx !== indexToRemove);
    if (onUpdateGpxUrls) {
      onUpdateGpxUrls(updated);
    }
    if (selectedMapIndex >= updated.length) {
      setSelectedMapIndex(Math.max(0, updated.length - 1));
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#417483]/20 p-5 shadow-md shadow-[#0D4D5E]/5 space-y-4 font-sans">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between border-b border-[#417483]/15 pb-3 gap-2">
        <div className="flex items-center space-x-2 text-[#0D4D5E]">
          <div className="p-1.5 rounded-lg bg-[#AAD0D1]/20 text-[#0D4D5E] border border-[#417483]/20">
            <Compass className="w-4 h-4 text-[#0D4D5E]" />
          </div>
          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider">
              {uiLang === 'DE' ? 'Offizielle Loipenkarten & GPX-Daten' : 'Tracciati Ufficiali GPX & Mappe Interattive'}
            </h3>
            <p className="text-[11px] text-[#417483] font-medium">
              {trackName} &bull; {gpxUrls.length} {gpxUrls.length === 1 ? (uiLang === 'DE' ? 'Trasse' : 'tracciato') : (uiLang === 'DE' ? 'Trassen' : 'tracciati')}
            </p>
          </div>
        </div>

        {onUpdateGpxUrls && (
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="text-[11px] font-bold text-[#0D4D5E] hover:text-[#417483] bg-[#FAFBFB] hover:bg-white px-2.5 py-1 rounded-lg border border-[#417483]/20 transition-all flex items-center gap-1 shadow-xs"
          >
            <Plus className="w-3 h-3 text-[#417483]" />
            <span>{isEditing ? (uiLang === 'DE' ? 'Fertig' : 'Chiudi Gestione') : (uiLang === 'DE' ? 'GPX Verwalten' : 'Gestisci Link GPX')}</span>
          </button>
        )}
      </div>

      {/* Dual View Mode Selector Tabs */}
      <div className="flex items-center gap-2 border-b border-[#417483]/15 pb-3">
        <button
          onClick={() => setActiveViewMode('osm')}
          className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            activeViewMode === 'osm'
              ? 'bg-[#0D4D5E] text-white shadow-md shadow-[#0D4D5E]/20 border border-[#0D4D5E]'
              : 'bg-[#FAFBFB] text-[#0D4D5E] hover:bg-white border border-[#417483]/20'
          }`}
        >
          <Globe className="w-4 h-4 text-[#AAD0D1]" />
          <span>{uiLang === 'DE' ? 'OpenStreetMap GPS-Kartographie' : 'Mappa GPS OpenStreetMap (OSM)'}</span>
        </button>

        <button
          onClick={() => setActiveViewMode('official')}
          className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            activeViewMode === 'official'
              ? 'bg-[#0D4D5E] text-white shadow-md shadow-[#0D4D5E]/20 border border-[#0D4D5E]'
              : 'bg-[#FAFBFB] text-[#0D4D5E] hover:bg-white border border-[#417483]/20'
          }`}
        >
          <Layers className="w-4 h-4 text-[#AAD0D1]" />
          <span>{uiLang === 'DE' ? 'Offizielle 2D-Karte / Einbettung' : 'Mappa Ufficiale 2D / Integrata'}</span>
        </button>
      </div>

      {/* VIEW MODE 1: OpenStreetMap Interactive GPS Route Viewer */}
      {activeViewMode === 'osm' && (
        <OpenStreetMapViewer
          trackName={trackName}
          trackId={trackId}
          gpxPoints={parsedStats?.points || []}
          segments={segments}
          hotspots={hotspots}
          uiLang={uiLang}
          onSelectSegment={onSelectSegment}
          onSelectHotspot={onSelectHotspot}
          onAssignCoordinates={onAssignCoordinates}
        />
      )}

      {/* VIEW MODE 2: Official Embedded 2D Map & Selector */}
      {activeViewMode === 'official' && (
        <div className="space-y-4">
      {gpxUrls.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {gpxUrls.map((url, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedMapIndex(idx)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedMapIndex === idx
                  ? 'bg-[#0D4D5E] text-white shadow-md shadow-[#0D4D5E]/20 border border-[#0D4D5E]'
                  : 'bg-[#FAFBFB] text-[#0D4D5E] hover:bg-white border border-[#417483]/20'
              }`}
            >
              <Map className="w-3.5 h-3.5 text-[#AAD0D1]" />
              <span>{uiLang === 'DE' ? `Trasse ${idx + 1}` : `Tracciato ${idx + 1}`}</span>
            </button>
          ))}

          {/* Quick Actions for Selected Map */}
          {activeUrl && (
            <div className="ml-auto flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setShowEmbed(!showEmbed)}
                className="text-xs font-bold text-[#0D4D5E] bg-[#FAFBFB] hover:bg-white px-2.5 py-1.5 rounded-xl border border-[#417483]/20 transition-all flex items-center gap-1.5 shadow-xs"
                title={showEmbed ? (uiLang === 'DE' ? 'Karte ausblenden' : 'Nascondi Mappa') : (uiLang === 'DE' ? 'Karte anzeigen' : 'Mostra Mappa')}
              >
                {showEmbed ? <EyeOff className="w-3.5 h-3.5 text-[#417483]" /> : <Eye className="w-3.5 h-3.5 text-[#417483]" />}
                <span>{showEmbed ? (uiLang === 'DE' ? 'Vorschau' : 'Mappa Integrata') : (uiLang === 'DE' ? 'Zeigen' : 'Apri Mappa')}</span>
              </button>

              <button
                onClick={() => handleCopyUrl(activeUrl, selectedMapIndex)}
                className="text-xs font-bold text-[#0D4D5E] bg-[#FAFBFB] hover:bg-white px-2.5 py-1.5 rounded-xl border border-[#417483]/20 transition-all flex items-center gap-1.5 shadow-xs"
              >
                {copiedIndex === selectedMapIndex ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">{uiLang === 'DE' ? 'Kopiert' : 'Copiato'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#417483]" />
                    <span>{uiLang === 'DE' ? 'Link Kopieren' : 'Copia Link'}</span>
                  </>
                )}
              </button>

              <a
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold bg-[#0D4D5E] hover:bg-[#417483] text-white px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
              >
                <Download className="w-3.5 h-3.5 text-[#AAD0D1]" />
                <span>{isGoogleDrive ? (uiLang === 'DE' ? 'GPX Herunterladen' : 'Scarica GPX') : (uiLang === 'DE' ? 'Mappa Apri' : 'Apri Mappa 2D')}</span>
              </a>

              <a
                href={activeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[#0D4D5E] bg-[#FAFBFB] hover:bg-white px-2.5 py-1.5 rounded-xl border border-[#417483]/20 transition-all flex items-center gap-1.5 shadow-xs"
              >
                <span>{uiLang === 'DE' ? 'Original' : 'Link Diretto'}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#417483]" />
              </a>
            </div>
          )}
        </div>
      )}

      {/* GPX Track telemetry stats if parsed successfully */}
      {parsedStats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 bg-[#FAFBFB] rounded-xl border border-[#417483]/20 text-xs">
          <div className="flex items-center space-x-2">
            <Activity className="w-4 h-4 text-[#0D4D5E]" />
            <div>
              <span className="text-[10px] uppercase text-[#417483] font-bold block">{uiLang === 'DE' ? 'Distanz' : 'Distanza'}</span>
              <span className="font-bold text-[#0D4D5E] font-mono text-xs">{parsedStats.distanceKm} km</span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <ArrowUpRight className="w-4 h-4 text-emerald-600" />
            <div>
              <span className="text-[10px] uppercase text-[#417483] font-bold block">{uiLang === 'DE' ? 'Aufstieg' : 'Dislivello +'}</span>
              <span className="font-bold text-emerald-700 font-mono text-xs">+{parsedStats.eleGain} m</span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Mountain className="w-4 h-4 text-blue-600" />
            <div>
              <span className="text-[10px] uppercase text-[#417483] font-bold block">{uiLang === 'DE' ? 'Max Höhe' : 'Altitudine Max'}</span>
              <span className="font-bold text-blue-700 font-mono text-xs">{parsedStats.maxEle} m</span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <ArrowDownRight className="w-4 h-4 text-amber-600" />
            <div>
              <span className="text-[10px] uppercase text-[#417483] font-bold block">{uiLang === 'DE' ? 'Min Höhe' : 'Altitudine Min'}</span>
              <span className="font-bold text-amber-700 font-mono text-xs">{parsedStats.minEle} m</span>
            </div>
          </div>
        </div>
      )}

      {/* Embedded Interactive Map / Drive Frame */}
      {showEmbed && activeUrl && (
        <div className="relative rounded-xl overflow-hidden border border-[#417483]/30 bg-[#FAFBFB] shadow-inner">
          <iframe
            src={embedUrl}
            title={`${trackName} - Tracciato Mappa ${selectedMapIndex + 1}`}
            className="w-full h-[450px] rounded-xl border-none"
            allow="autoplay"
            allowFullScreen
          />
        </div>
      )}
        </div>
      )}

      {/* Empty State */}
      {gpxUrls.length === 0 && !isEditing && (
        <div className="p-4 bg-[#FAFBFB] border border-dashed border-[#417483]/30 rounded-xl text-center space-y-2">
          <p className="text-xs text-[#417483] font-medium">
            {uiLang === 'DE' ? 'Keine GPX- oder Karten-Links für diese Strecke hinterlegt.' : 'Nessun link GPX o mappa interattiva inserito per questa pista.'}
          </p>
        </div>
      )}

      {/* Editing / Management Form */}
      {isEditing && (
        <div className="bg-[#FAFBFB] p-4 rounded-xl border border-[#417483]/20 space-y-3 animate-fadeIn">
          <span className="text-[10px] font-bold text-[#0D4D5E] uppercase tracking-wider block">
            {uiLang === 'DE' ? 'GPX / Karten-Links verwalten' : 'Gestione Link GPX e Mappe Interattive'}
          </span>

          {/* List of existing URLs */}
          {gpxUrls.length > 0 && (
            <div className="space-y-2">
              {gpxUrls.map((url, idx) => (
                <div key={idx} className="flex items-center justify-between gap-2 bg-white p-2.5 rounded-lg border border-[#417483]/20 text-xs">
                  <span className="font-mono text-[#0D4D5E] truncate text-[11px] flex-1">{url}</span>
                  <button
                    onClick={() => handleRemoveUrl(idx)}
                    className="text-slate-400 hover:text-red-600 p-1 rounded transition-colors"
                    title="Rimuovi Link"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Add new URL input */}
          <div className="flex gap-2">
            <input
              type="text"
              value={newUrlInput}
              onChange={(e) => setNewUrlInput(e.target.value)}
              className="flex-1 bg-white border border-[#417483]/30 rounded-lg px-3 py-1.5 text-xs text-[#0D4D5E] font-mono focus:border-[#0D4D5E] focus:outline-none"
              placeholder="Incolla link GPX o Google Drive (es. https://drive.google.com/file/d/...)"
            />
            <button
              onClick={handleAddUrl}
              className="bg-[#0D4D5E] hover:bg-[#417483] text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{uiLang === 'DE' ? 'Hinzufügen' : 'Aggiungi'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};


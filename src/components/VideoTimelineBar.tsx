import React, { useState } from 'react';
import { 
  Globe, 
  FileText, 
  BarChart3, 
  Image as ImageIcon, 
  Video, 
  Layers, 
  Clock, 
  Sparkles,
  Info,
  CheckCircle2,
  PieChart
} from 'lucide-react';
import { Track, Segment, Hotspot } from '../types';

interface VideoTimelineBarProps {
  track: Track;
  selectedSegmentId: string | null;
  onSelectSegment: (id: string) => void;
  onSelectHotspot: (id: string) => void;
  uiLang: 'DE' | 'IT';
}

// Helper to extract total duration in seconds from duration text like "09:09 (549s)" or maximum timestamp
export function parseDurationSec(durationText: string, segments: Segment[], hotspots: Hotspot[]): number {
  if (durationText) {
    const match = durationText.match(/\((\d+)s\)/);
    if (match && match[1]) {
      const parsed = parseInt(match[1], 10);
      if (parsed > 0) return parsed;
    }
    const colonMatch = durationText.match(/(\d+):(\d+)/);
    if (colonMatch) {
      const min = parseInt(colonMatch[1], 10);
      const sec = parseInt(colonMatch[2], 10);
      const total = min * 60 + sec;
      if (total > 0) return total;
    }
  }

  // Fallback: max timestamp from segments and hotspots
  let maxSec = 300;
  segments.forEach(s => {
    if (s.end_sec && s.end_sec > maxSec) maxSec = s.end_sec;
  });
  hotspots.forEach(h => {
    if (h.trigger_sec && h.trigger_sec > maxSec) maxSec = h.trigger_sec;
  });

  return maxSec;
}

// Format seconds into MM:SS
function formatMmSs(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export const VideoTimelineBar: React.FC<VideoTimelineBarProps> = ({
  track,
  selectedSegmentId,
  onSelectSegment,
  onSelectHotspot,
  uiLang
}) => {
  const [hoveredItem, setHoveredItem] = useState<{
    type: 'segment' | 'hotspot' | 'text' | 'infographic' | 'photo' | 'video';
    id: string;
    title: string;
    sub: string;
    timeSec: number;
    timeEndSec?: number;
    url?: string;
  } | null>(null);

  const totalSec = parseDurationSec(track.durationText, track.segments, track.hotspots);

  // Collect all content items with timestamps and types
  interface ContentMarker {
    id: string;
    timeSec: number;
    type: '360' | 'text' | 'infographic' | 'photo' | 'video';
    title: string;
    detail: string;
    panoUrl?: string;
  }

  const markers: ContentMarker[] = [];

  // Add 360° Hotspots
  track.hotspots.forEach(h => {
    markers.push({
      id: h.id,
      timeSec: h.trigger_sec,
      type: '360',
      title: h.name || h.name_it || h.name_de || 'Hotspot 360°',
      detail: h.infoText || h.infoText_it || h.infoText_de || '',
      panoUrl: h.panoee_url
    });
  });

  // Analyze segments for texts, infographics, photos, and youtube videos
  track.segments.forEach(s => {
    const midPoint = Math.round((s.start_sec + s.end_sec) / 2);

    // Text content marker
    if (s.detailedInfo || s.highlight_descrizione_visiva) {
      markers.push({
        id: `${s.segment_id}-txt`,
        timeSec: s.start_sec + 5,
        type: 'text',
        title: `Testo Narrative (${s.segment_id})`,
        detail: s.highlight_descrizione_visiva || s.detailedInfo || ''
      });
    }

    // Infographic content marker (if tag or description mentions data / stats / [APPROFONDIMENTO] / schema)
    if (
      (s.tag && (s.tag.toLowerCase().includes('infrastruttur') || s.tag.toLowerCase().includes('dati') || s.tag.toLowerCase().includes('resilienz') || s.tag.toLowerCase().includes('tecnic'))) ||
      (s.perche_tenerlo && s.perche_tenerlo.toLowerCase().includes('hotspot'))
    ) {
      markers.push({
        id: `${s.segment_id}-info`,
        timeSec: Math.min(s.end_sec - 5, s.start_sec + 15),
        type: 'infographic',
        title: `Infografica & Dati (${s.tag})`,
        detail: s.perche_tenerlo || 'Infografica tecnica integrata'
      });
    }

    // Photo media marker
    if (s.imageName || (s.imageNames && s.imageNames.length > 0)) {
      markers.push({
        id: `${s.segment_id}-img`,
        timeSec: midPoint,
        type: 'photo',
        title: `Foto & Thumbnail (${s.imageName || s.imageNames?.join(', ')})`,
        detail: `Galleria immagini per ${s.label}`
      });
    }

    // External Video media marker
    if (s.videoUrl || (s.videoUrls && s.videoUrls.length > 0)) {
      markers.push({
        id: `${s.segment_id}-vid`,
        timeSec: midPoint + 8,
        type: 'video',
        title: `Video Correlato YouTube`,
        detail: s.videoUrl || s.videoUrls?.[0] || 'Estratto video supplementare'
      });
    }
  });

  // Calculate content coverage / density
  // Total covered time by segments
  let coveredSeconds = 0;
  const timeBitmap = new Array(totalSec + 1).fill(false);

  track.segments.forEach(s => {
    const start = Math.max(0, Math.min(totalSec, s.start_sec));
    const end = Math.max(0, Math.min(totalSec, s.end_sec));
    for (let i = start; i <= end; i++) {
      timeBitmap[i] = true;
    }
  });

  coveredSeconds = timeBitmap.filter(Boolean).length;
  const coveragePercent = Math.min(100, Math.round((coveredSeconds / totalSec) * 100));

  // Count by marker type
  const count360 = markers.filter(m => m.type === '360').length;
  const countText = markers.filter(m => m.type === 'text').length;
  const countInfo = markers.filter(m => m.type === 'infographic').length;
  const countPhoto = markers.filter(m => m.type === 'photo').length;
  const countVideo = markers.filter(m => m.type === 'video').length;

  return (
    <div className="bg-white rounded-2xl border border-[#417483]/20 p-5 shadow-md shadow-[#0D4D5E]/5 space-y-4 font-sans mt-4">
      {/* Header & Density Overview */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#417483]/15 pb-3">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg bg-[#0D4D5E] flex items-center justify-center text-white shadow-sm">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-display font-bold text-xs uppercase tracking-wider text-[#0D4D5E] flex items-center gap-2">
              <span>{uiLang === 'DE' ? 'Inhaltszeitleiste & Belegungsgrad' : 'Timeline Contenuti & Densità Video'}</span>
              <span className="text-[10px] font-mono font-bold bg-[#0D4D5E]/10 text-[#0D4D5E] px-2 py-0.5 rounded-full">
                00:00 - {formatMmSs(totalSec)}
              </span>
            </h3>
            <p className="text-[10px] text-[#417483] font-medium">
              {uiLang === 'DE' 
                ? 'Visualisierung der aktivierten Abschnitte und sekundengenauen Multimedia-Hotspots.'
                : 'Visualizzazione interattiva dei segmenti selezionati e dei contenuti inseriti secondo per secondo.'}
            </p>
          </div>
        </div>

        {/* Content Density Meter Badge */}
        <div className="flex items-center gap-3 bg-[#FAFBFB] p-2.5 rounded-xl border border-[#417483]/15 shrink-0">
          <div className="text-right">
            <div className="text-[10px] uppercase font-bold text-[#417483] tracking-wider">
              {uiLang === 'DE' ? 'Abdeckung / Densität' : 'Copertura Contenuti'}
            </div>
            <div className="text-sm font-extrabold text-[#0D4D5E] font-display flex items-center justify-end gap-1">
              <span>{coveragePercent}%</span>
              <span className="text-[10px] font-normal text-slate-500">
                ({coveredSeconds}s / {totalSec}s)
              </span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-slate-200 flex items-center justify-center relative bg-white shadow-inner">
            <svg className="w-full h-full transform -rotate-90 absolute inset-0" viewBox="0 0 36 36">
              <path
                className="text-slate-200"
                strokeWidth="4"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-[#0D4D5E] transition-all duration-500"
                strokeDasharray={`${coveragePercent}, 100`}
                strokeWidth="4"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <Sparkles className="w-4 h-4 text-[#0D4D5E]" />
          </div>
        </div>
      </div>

      {/* Legend & Content Symbols */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#0D4D5E] bg-[#FAFBFB] p-2.5 rounded-xl border border-[#417483]/10 font-medium">
        <span className="font-bold uppercase tracking-wider text-[#417483] flex items-center gap-1">
          <Info className="w-3 h-3 text-[#0D4D5E]" />
          <span>{uiLang === 'DE' ? 'Inhaltssymbole:' : 'Simboli Contenuto:'}</span>
        </span>

        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1 bg-[#0D4D5E]/10 px-2 py-0.5 rounded text-[#0D4D5E] font-bold border border-[#0D4D5E]/20">
            <Globe className="w-3 h-3 text-[#0D4D5E]" />
            <span>360° Foto ({count360})</span>
          </span>

          <span className="inline-flex items-center gap-1 bg-amber-500/15 px-2 py-0.5 rounded text-amber-900 font-bold border border-amber-500/30">
            <FileText className="w-3 h-3 text-amber-700" />
            <span>Testo/Info ({countText})</span>
          </span>

          <span className="inline-flex items-center gap-1 bg-purple-500/15 px-2 py-0.5 rounded text-purple-900 font-bold border border-purple-500/30">
            <BarChart3 className="w-3 h-3 text-purple-700" />
            <span>Infografica ({countInfo})</span>
          </span>

          <span className="inline-flex items-center gap-1 bg-emerald-500/15 px-2 py-0.5 rounded text-emerald-900 font-bold border border-emerald-500/30">
            <ImageIcon className="w-3 h-3 text-emerald-700" />
            <span>Foto ({countPhoto})</span>
          </span>

          <span className="inline-flex items-center gap-1 bg-rose-500/15 px-2 py-0.5 rounded text-rose-900 font-bold border border-rose-500/30">
            <Video className="w-3 h-3 text-rose-700" />
            <span>Video YouTube ({countVideo})</span>
          </span>
        </div>
      </div>

      {/* Main Interactive Timeline Container */}
      <div className="relative pt-6 pb-8 px-2 bg-[#061e24] rounded-xl border border-[#0D4D5E]/30 overflow-hidden shadow-inner">
        {/* Time ruler ticks */}
        <div className="absolute top-1 left-2 right-2 flex justify-between text-[8px] font-mono text-[#AAD0D1]/60 border-b border-white/10 pb-1">
          <span>00:00</span>
          <span>{formatMmSs(Math.round(totalSec * 0.25))}</span>
          <span>{formatMmSs(Math.round(totalSec * 0.5))}</span>
          <span>{formatMmSs(Math.round(totalSec * 0.75))}</span>
          <span>{formatMmSs(totalSec)}</span>
        </div>

        {/* Base Track Line */}
        <div className="relative h-9 bg-slate-900/80 rounded-lg border border-white/10 my-1 overflow-visible">
          {/* Background grid lines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px)] bg-[size:10%_100%]" />

          {/* Render Segment Color Blocks */}
          {track.segments.map((s, idx) => {
            const leftPercent = Math.max(0, Math.min(100, (s.start_sec / totalSec) * 100));
            const widthPercent = Math.max(1, Math.min(100 - leftPercent, ((s.end_sec - s.start_sec) / totalSec) * 100));
            const isSelected = selectedSegmentId === s.segment_id;

            // Palette colors for segment blocks
            const colors = [
              'bg-[#0D4D5E] border-[#AAD0D1]',
              'bg-teal-700 border-teal-300',
              'bg-sky-700 border-sky-300',
              'bg-cyan-700 border-cyan-300',
              'bg-emerald-800 border-emerald-300'
            ];
            const colorClass = colors[idx % colors.length];

            return (
              <div
                key={s.segment_id}
                onClick={() => onSelectSegment(s.segment_id)}
                onMouseEnter={() => setHoveredItem({
                  type: 'segment',
                  id: s.segment_id,
                  title: `${s.segment_id}: ${s.label}`,
                  sub: `${s.tag} (${formatMmSs(s.start_sec)} - ${formatMmSs(s.end_sec)})`,
                  timeSec: s.start_sec,
                  timeEndSec: s.end_sec
                })}
                onMouseLeave={() => setHoveredItem(null)}
                style={{
                  left: `${leftPercent}%`,
                  width: `${widthPercent}%`
                }}
                className={`absolute top-1 bottom-1 rounded-md border cursor-pointer transition-all duration-200 flex items-center justify-center px-1 group overflow-hidden ${colorClass} ${
                  isSelected 
                    ? 'ring-2 ring-[#AAD0D1] ring-offset-1 ring-offset-slate-900 z-10 brightness-125 scale-y-105 shadow-lg' 
                    : 'opacity-85 hover:opacity-100 hover:scale-y-105 z-0'
                }`}
                title={`${s.segment_id}: ${s.label}`}
              >
                <span className="text-[9px] font-mono font-bold text-white truncate drop-shadow-sm select-none">
                  {s.segment_id}
                </span>
              </div>
            );
          })}

          {/* Render Content Markers (Pins) according to exact timestamp second */}
          {markers.map((m) => {
            const posPercent = Math.max(0, Math.min(100, (m.timeSec / totalSec) * 100));

            // Icon styling depending on content type
            let iconComponent = <Globe className="w-3 h-3 text-white" />;
            let badgeBg = 'bg-[#0D4D5E] border-white/50 text-white';

            if (m.type === '360') {
              iconComponent = <Globe className="w-3 h-3 text-cyan-200" />;
              badgeBg = 'bg-[#0D4D5E] border-cyan-300 text-white ring-2 ring-cyan-400/40';
            } else if (m.type === 'text') {
              iconComponent = <FileText className="w-3 h-3 text-amber-200" />;
              badgeBg = 'bg-amber-600 border-amber-300 text-white';
            } else if (m.type === 'infographic') {
              iconComponent = <BarChart3 className="w-3 h-3 text-purple-200" />;
              badgeBg = 'bg-purple-700 border-purple-300 text-white';
            } else if (m.type === 'photo') {
              iconComponent = <ImageIcon className="w-3 h-3 text-emerald-200" />;
              badgeBg = 'bg-emerald-600 border-emerald-300 text-white';
            } else if (m.type === 'video') {
              iconComponent = <Video className="w-3 h-3 text-rose-200" />;
              badgeBg = 'bg-rose-600 border-rose-300 text-white';
            }

            return (
              <div
                key={m.id}
                onClick={() => {
                  if (m.type === '360') {
                    onSelectHotspot(m.id);
                  }
                }}
                onMouseEnter={() => setHoveredItem({
                  type: m.type === '360' ? 'hotspot' : m.type,
                  id: m.id,
                  title: m.title,
                  sub: m.detail,
                  timeSec: m.timeSec,
                  url: m.panoUrl
                })}
                onMouseLeave={() => setHoveredItem(null)}
                style={{ left: `${posPercent}%` }}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 cursor-pointer group"
              >
                {/* Marker Symbol Pin */}
                <div className={`p-1 rounded-full border shadow-md transition-all duration-200 transform group-hover:scale-125 hover:z-30 ${badgeBg}`}>
                  {iconComponent}
                </div>

                {/* Vertical timestamp indicator line */}
                <div className="w-0.5 h-3 bg-white/40 mx-auto group-hover:bg-white transition-colors" />
              </div>
            );
          })}
        </div>

        {/* Dynamic Tooltip on Hover */}
        {hoveredItem ? (
          <div className="absolute bottom-1 left-4 right-4 bg-slate-900/95 border border-[#AAD0D1]/50 text-white p-2.5 rounded-lg shadow-xl backdrop-blur-md flex items-center justify-between gap-3 text-xs animate-fadeIn z-40 font-sans">
            <div className="flex items-center space-x-2.5 overflow-hidden">
              <span className="font-mono font-bold bg-[#0D4D5E] text-[#AAD0D1] px-2 py-0.5 rounded text-[10px] shrink-0 border border-[#417483]/30">
                {formatMmSs(hoveredItem.timeSec)}
                {hoveredItem.timeEndSec !== undefined ? ` - ${formatMmSs(hoveredItem.timeEndSec)}` : ''}
              </span>
              <div className="truncate">
                <span className="font-bold text-white block truncate">{hoveredItem.title}</span>
                <span className="text-[10px] text-slate-300 truncate block">{hoveredItem.sub}</span>
              </div>
            </div>

            {hoveredItem.url && (
              <a
                href={hoveredItem.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 bg-[#0D4D5E] hover:bg-[#0D4D5E]/80 text-[#AAD0D1] text-[10px] font-bold px-2.5 py-1 rounded border border-[#AAD0D1]/30 flex items-center gap-1 transition-all"
              >
                <span>360° Tour</span>
              </a>
            )}
          </div>
        ) : (
          <div className="text-[10px] font-mono text-[#AAD0D1]/70 text-center mt-1">
            {uiLang === 'DE' 
              ? '💡 Passe den Mauszeiger über Segmente oder Symbole für Details | Klicke, um ein Segment auszuwählen'
              : '💡 Passa il cursore sui segmenti o sui simboli per i dettagli | Clicca per selezionare un segmento'}
          </div>
        )}
      </div>
    </div>
  );
};

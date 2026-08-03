import React, { useState } from 'react';
import { Map, ExternalLink, Copy, Check, Eye, EyeOff, Plus, Trash2, Compass } from 'lucide-react';

interface GpxMapViewerProps {
  gpxUrls: string[];
  trackName: string;
  uiLang: 'DE' | 'IT' | 'EN';
  onUpdateGpxUrls?: (urls: string[]) => void;
}

export const GpxMapViewer: React.FC<GpxMapViewerProps> = ({
  gpxUrls = [],
  trackName,
  uiLang,
  onUpdateGpxUrls
}) => {
  const [selectedMapIndex, setSelectedMapIndex] = useState<number>(0);
  const [showEmbed, setShowEmbed] = useState<boolean>(true);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [newUrlInput, setNewUrlInput] = useState<string>('');
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const activeUrl = gpxUrls[selectedMapIndex] || gpxUrls[0] || '';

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

      {/* Selector Buttons for Multiple Track Maps */}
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
            <div className="ml-auto flex items-center gap-2">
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
                href={activeUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                className="text-xs font-bold bg-[#0D4D5E] hover:bg-[#417483] text-white px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
              >
                <span>{uiLang === 'DE' ? 'Mappa Apri' : 'Apri Mappa 2D'}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#AAD0D1]" />
              </a>
            </div>
          )}
        </div>
      )}

      {/* Embedded Interactive Map Frame */}
      {showEmbed && activeUrl && (
        <div className="relative rounded-xl overflow-hidden border border-[#417483]/30 bg-[#FAFBFB] shadow-inner">
          <iframe
            src={activeUrl}
            title={`${trackName} - Tracciato Mappa ${selectedMapIndex + 1}`}
            className="w-full h-[420px] rounded-xl border-none"
            allowFullScreen
          />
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
              placeholder="Incolla link mappa (es. https://maps.dolomitinordicski.com/...)"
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

export interface Segment {
  segment_id: string;
  start_sec: number | null;
  end_sec: number | null;
  duration_sec: number;
  highlight_descrizione_visiva: string;
  perche_tenerlo: string;
  confidenza_1_5: number;
  label: string;
  tag: string;
  // Localized values
  label_de?: string;
  label_it?: string;
  label_en?: string;
  tag_de?: string;
  tag_it?: string;
  tag_en?: string;
  highlight_descrizione_visiva_de?: string;
  highlight_descrizione_visiva_it?: string;
  highlight_descrizione_visiva_en?: string;
  perche_tenerlo_de?: string;
  perche_tenerlo_it?: string;
  perche_tenerlo_en?: string;
  // Deep-dive fields (multilingual)
  detailedInfo?: string;
  detailedInfo_de?: string;
  detailedInfo_it?: string;
  detailedInfo_en?: string;
  imageName?: string;
  imageName_de?: string;
  imageName_it?: string;
  imageName_en?: string;
  videoUrl?: string;
  videoUrl_de?: string;
  videoUrl_it?: string;
  videoUrl_en?: string;
  // Multiple media supports (multilingual)
  imageNames?: string[];
  imageNames_de?: string[];
  imageNames_it?: string[];
  imageNames_en?: string[];
  videoUrls?: string[];
  videoUrls_de?: string[];
  videoUrls_it?: string[];
  videoUrls_en?: string[];
  // GPS Location for OpenStreetMap
  lat?: number;
  lon?: number;
}

export interface Hotspot {
  id: string;
  name: string;
  trigger_sec: number;
  panoee_url: string;
  infoText?: string;
  // Localized values
  name_de?: string;
  name_it?: string;
  name_en?: string;
  infoText_de?: string;
  infoText_it?: string;
  infoText_en?: string;
  // Deep-dive fields (multilingual)
  detailedInfo?: string;
  detailedInfo_de?: string;
  detailedInfo_it?: string;
  detailedInfo_en?: string;
  imageName?: string;
  imageName_de?: string;
  imageName_it?: string;
  imageName_en?: string;
  videoUrl?: string;
  videoUrl_de?: string;
  videoUrl_it?: string;
  videoUrl_en?: string;
  // Multiple media supports (multilingual)
  imageNames?: string[];
  imageNames_de?: string[];
  imageNames_it?: string[];
  imageNames_en?: string[];
  videoUrls?: string[];
  videoUrls_de?: string[];
  videoUrls_it?: string[];
  videoUrls_en?: string[];
  // GPS Location for OpenStreetMap
  lat?: number;
  lon?: number;
}

export interface Track {
  id: string;
  prefix: string;
  name: string;
  subName: string;
  videoId: string;
  durationText: string;
  videoTitle: string;
  description: string;
  pisteText: string;
  segments: Segment[];
  hotspots: Hotspot[];
  workNotes: string;
  openingGuarantee: string;
  gpxUrls?: string[];
  scenicDetails?: string;
  isPlaceholder?: boolean;
  // Localized values
  name_de?: string;
  name_it?: string;
  name_en?: string;
  subName_de?: string;
  subName_it?: string;
  subName_en?: string;
  description_de?: string;
  description_it?: string;
  description_en?: string;
  pisteText_de?: string;
  pisteText_it?: string;
  pisteText_en?: string;
  openingGuarantee_de?: string;
  openingGuarantee_it?: string;
  openingGuarantee_en?: string;
  scenicDetails_de?: string;
  scenicDetails_it?: string;
  scenicDetails_en?: string;
}

export interface LogEntry {
  timestamp: string;
  author: string;
  description: string;
  trackName: string;
}

export type Language = 'DE' | 'IT' | 'EN';
export type ActiveTab = 'interactive' | 'json' | 'import';
export type ExportMode = 'single' | 'project';

export interface MultiInputProps {
  label: string;
  values: string[];
  onChange: (newValues: string[]) => void;
  placeholder?: string;
}

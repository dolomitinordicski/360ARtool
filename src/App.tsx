import React, { useState, useEffect } from 'react';
import { 
  Video, 
  Image,
  MapPin, 
  Eye, 
  Check, 
  Copy, 
  ExternalLink, 
  AlertCircle, 
  Sparkles, 
  Clock, 
  Sliders, 
  Layers, 
  ChevronRight,
  RefreshCw,
  Plus,
  Trash2,
  Save,
  Edit3,
  AlertTriangle,
  Info,
  Map,
  Upload,
  FileText,
  CheckCircle2,
  Globe,
  History,
  User,
  Download,
  Play,
  Database,
  RotateCcw,
  Cloud,
  CloudOff
} from 'lucide-react';
import { Segment, Hotspot, Track, LogEntry, Language, ActiveTab, ExportMode } from './types';
import { tracksData } from './data/tracks';
import { VideoTimelineBar } from './components/VideoTimelineBar';
import { GpxMapViewer } from './components/GpxMapViewer';
import { subscribeToTracks, subscribeToMetadata, saveAllToFirestore, saveTrackToFirestore } from './lib/firebase';

const initialTracksData: Track[] = tracksData;


// Helper to safely parse comma-separated or array values into a clean string array
const getAsArray = (val: any): string[] => {
  if (!val) return [];
  if (Array.isArray(val)) return val.map(v => String(v).trim()).filter(Boolean);
  if (typeof val === 'string') {
    return val.split(',').map(s => s.trim()).filter(Boolean);
  }
  return [String(val).trim()];
};

// Static translations dictionary for all 10 tracks to satisfy multilingual requirement for every card
const staticTrackTranslations: Record<string, {
  name_de: string; name_it: string; name_en: string;
  subName_de: string; subName_it: string; subName_en: string;
  description_de: string; description_it: string; description_en: string;
  pisteText_de: string; pisteText_it: string; pisteText_en: string;
  openingGuarantee_de: string; openingGuarantee_it: string; openingGuarantee_en: string;
  scenicDetails_de: string; scenicDetails_it: string; scenicDetails_en: string;
}> = {
  "val-casies": {
    name_de: "Gsiesertal / Val Casies",
    name_it: "Val Casies / Gsiesertal",
    name_en: "Val Casies / Gsiesertal Valley",
    subName_de: "St. Magdalena - Talschluss",
    subName_it: "St. Magdalena - Talschluss",
    subName_en: "St. Magdalena - Talschluss",
    description_de: "Narrative Segmentierung des 6-fach beschleunigten Filmmaterials der Loipen St. Magdalena - Talschluss und Rundkurs Mooswald. Loipen hervorragend präpariert mit Schneegarantie ab 8. Dezember. Im Hintergrund des offenen Tals ragen die spektakulären und panoramischen Pragser Dolomiten empor.",
    description_it: "Segmentazione narrativa del footage accelerato 6x delle piste St. Magdalena - Talschluss e Rundkurs Mooswald. Piste preparate con eccellenza e garanzia di innevamento dall'8 dicembre. Sullo sfondo della valle aperta si stagliano le spettacolari e panoramiche Dolomiti di Braies.",
    description_en: "Narrative segmentation of the 6x accelerated footage of the St. Magdalena - Talschluss and Rundkurs Mooswald tracks. Perfectly groomed slopes with guaranteed snow from December 8th. The spectacular and panoramic Pragser Dolomites stand out in the background of the open valley.",
    pisteText_de: "St. Magdalena - Talschluss und Rundkurs Mooswald",
    pisteText_it: "St. Magdalena - Talschluss e Rundkurs Mooswald",
    pisteText_en: "St. Magdalena - Talschluss and Rundkurs Mooswald",
    openingGuarantee_de: "Schneegarantie ab 8. Dezember mit hervorragend präparierten Loipen von hoher Qualität Dolomiti NordicSki.",
    openingGuarantee_it: "Garanzia di apertura piste dall'8 dicembre con battitura impeccabile ad alta qualità Dolomiti NordicSki.",
    openingGuarantee_en: "Guaranteed slope opening from December 8th with pristine high-quality grooming by Dolomiti NordicSki.",
    scenicDetails_de: "Im Hintergrund des wunderschönen offenen Tals ragen die spektakulären und panoramischen Pragser Dolomiten empor.",
    scenicDetails_it: "Sullo sfondo della splendida valle aperta si vedono le maestose e innevate Dolomiti di Braies.",
    scenicDetails_en: "In the background of the beautiful open valley, the majestic and snow-covered Braies Dolomites stand out."
  },
  "osttirol": {
    name_de: "Osttirol / Obertilliach",
    name_it: "Osttirol / Obertilliach",
    name_en: "Osttirol / Obertilliach",
    subName_de: "Biathlonzentrum",
    subName_it: "Stadio del Biathlon",
    subName_en: "Biathlon Stadium",
    description_de: "Narrative Segmentierung des 6-fach beschleunigten Filmmaterials der Loipen Leitertalrunde und Gailrunde, aufgenommen ab dem Biathlonzentrum. Technische Exzellenz und Schneegarantie ab 8. Dezember dank moderner Snowfarming-Technologie.",
    description_it: "Segmentazione narrativa del footage accelerato 6x delle piste Leitertalrunde e Gailrunde, registrato a partire dallo stadio del Biathlon. Eccellenza tecnica e innevamento garantito dall'8 dicembre con moderna tecnologia di snowfarming.",
    description_en: "Narrative segmentation of the 6x accelerated footage of the Leitertalrunde and Gailrunde tracks, recorded starting from the Biathlon Stadium. Technical excellence and guaranteed snow from December 8th with modern snowfarming technology.",
    pisteText_de: "Leitertalrunde und Gailrunde",
    pisteText_it: "Leitertalrunde e Gailrunde",
    pisteText_en: "Leitertalrunde and Gailrunde",
    openingGuarantee_de: "Wintersaison und optimale Ski-Bedingungen ab 8. Dezember garantiert, auch dank der modernen Snowfarming-Reserven in Obertilliach.",
    openingGuarantee_it: "Stagione invernale e sciabilità ottimale garantite a partire dall'8 dicembre grazie anche alle moderne riserve di snowfarming ad Obertilliach.",
    openingGuarantee_en: "Winter season and optimal skiability guaranteed starting from December 8th, also thanks to the modern snowfarming reserves in Obertilliach.",
    scenicDetails_de: "Unberührtes Tal, umgeben von den Karnischen Alpen, mit technischen Loipen von Weltklasse-Niveau.",
    scenicDetails_it: "Vallata incontaminata circondata dalle Alpi Carniche, con tracciati tecnici di livello mondiale.",
    scenicDetails_en: "Pristine valley surrounded by the Carnic Alps, with world-class technical tracks."
  },
  "toblach-nordic-arena": {
    name_de: "3 Zinnen Dolomiten – Toblach / Nordic Arena",
    name_it: "3 Zinnen Dolomiten – Toblach / Nordic Arena",
    name_en: "3 Zinnen Dolomites – Toblach / Nordic Arena",
    subName_de: "Nordic Arena → Toblacher See → Dürrensee → Im Gemärk",
    subName_it: "Nordic Arena → Lago di Dobbiaco → Lago di Landro → Cimabanche",
    subName_en: "Nordic Arena → Lake Dobbiaco → Lake Landro → Cimabanche",
    description_de: "Kartierung der Verbindungsloipe Toblach - Cortina ab der berühmten Nordic Arena, vorbei am herrlichen Toblacher See und dem Blick auf die Drei Zinnen bis nach Im Gemärk (Cimabanche).",
    description_it: "Mappatura e segmentazione narrativa della celebre pista di collegamento tra Dobbiaco e Cimabanche. Attraversa i laghi alpini di Dobbiaco e Landro e si addentra nei parchi naturali con viste uniche sulle Tre Cime di Lavaredo.",
    description_en: "Mapping and narrative segmentation of the famous connecting track between Dobbiaco and Cimabanche. It crosses the alpine lakes of Dobbiaco and Landro, entering natural parks with unique views of the Tre Cime di Lavaredo.",
    pisteText_de: "Nordic Arena - Toblacher See - Dürrensee - Im Gemärk",
    pisteText_it: "Nordic Arena - Lago di Dobbiaco - Lago di Landro - Cimabanche",
    pisteText_en: "Nordic Arena - Lake Dobbiaco - Lake Landro - Cimabanche",
    openingGuarantee_de: "Schneegarantie und professionelle Präparierung mit hoher Präzision für die gesamte Wintersaison ab 8. Dezember.",
    openingGuarantee_it: "Garanzia apertura dall'8 dicembre. Accesso diretto con treno dalla Val Pusteria, parcheggio alla Nordic Arena. Stesso tracciato ciclabile in estate lungo l'ex ferrovia.",
    openingGuarantee_en: "Guaranteed opening from December 8th. Direct access by train from Val Pusteria, parking at the Nordic Arena. Same cycle path in summer along the former railway.",
    scenicDetails_de: "Eine Reise ins Herz der Dolomiten, UNESCO-Welterbe, entlang alpiner Seen und legendärer Gipfel.",
    scenicDetails_it: "Dalla Nordic Arena di Dobbiaco, tra il Lago di Dobbiaco e il Lago di Landro, fino a Cimabanche con vista sulle Tre Cime di Lavaredo. Attraversa i Parchi Naturali Tre Cime e Fanes-Sennes-Braies. Patrimonio UNESCO Dolomiti.",
    scenicDetails_en: "From the Nordic Arena of Dobbiaco, between Lake Dobbiaco and Lake Landro, up to Cimabanche with view of the Tre Cime di Lavaredo. Crosses the Tre Cime and Fanes-Sennes-Braies Natural Parks. UNESCO Dolomites Heritage."
  },
  "braies-plaetzwiese": {
    name_de: "Pragser Tal / Braies",
    name_it: "Valle di Braies / Pragser Tal",
    name_en: "Braies Valley / Pragser Tal",
    subName_de: "Plätzwiese Höhenloipe",
    subName_it: "Prato Piazza Pista d'Alta Quota",
    subName_en: "Prato Piazza High Altitude Track",
    description_de: "Höhenloipe auf dem Hochplateau der Plätzwiese auf 2.000 Metern Höhe, umgeben von der Rotwand und dem Dürrenstein. Ideal für das sportliche Training in einer spektakulären Naturkulisse.",
    description_it: "Tracciato d'alta quota sull'altopiano di Prato Piazza a 2.000 metri di quota, circondato dalla Croda Rossa e dal Picco di Vallandro. Ideale per la preparazione atletica in un contesto naturale spettacolare.",
    description_en: "High-altitude track on the Prato Piazza plateau at 2,000 meters altitude, surrounded by Croda Rossa and Picco di Vallandro. Ideal for athletic preparation in a spectacular natural context.",
    pisteText_de: "Höhenloipe – Hochplateau Plätzwiese",
    pisteText_it: "Höhenloipe – Altopiano di Plätzwiese",
    pisteText_en: "Höhenloipe – Plätzwiese Plateau",
    openingGuarantee_de: "Hervorragende Schneegarantie ab Anfang Dezember dank der Höhenlage von 2.000 Metern mit exzellenter Pistenpräparierung.",
    openingGuarantee_it: "Garanzia di innevamento eccezionale dall'inizio di dicembre grazie ai 2.000 metri di altitudine, con battitura d'eccellenza per atleti.",
    openingGuarantee_en: "Exceptional snow guarantee from the beginning of December thanks to the 2,000-meter altitude, with professional-grade grooming for athletes.",
    scenicDetails_de: "Einzigartiges und unberührtes Hochplateau im Herzen des Naturparks Fanes-Sennes-Prags, im Angesicht der Dolomitengiganten.",
    scenicDetails_it: "Un altopiano unico e incontaminato nel cuore del Parco Naturale Fanes-Sennes-Braies, al cospetto di giganti di dolomia.",
    scenicDetails_en: "A unique and pristine plateau in the heart of the Fanes-Sennes-Braies Nature Park, in the presence of dolomite giants."
  },
  "antholz-see": {
    name_de: "Antholzertal / Valle Anterselva",
    name_it: "Valle di Anterselva / Antholzertal",
    name_en: "Antholz Valley / Antholzertal",
    subName_de: "Antholzer See & Südtirol Arena",
    subName_it: "Südtirol Arena & Lago di Anterselva",
    subName_en: "Südtirol Arena & Lake Antholz",
    description_de: "Seerunde und Loipen der Südtirol Arena Antholz auf 1.640 m ü.d.M., historischer Austragungsort des Weltcups und der kommenden Olympischen Winterspiele Mailand-Cortina 2026.",
    description_it: "Anello del lago e tracciati della Südtirol Arena di Anterselva a 1.640 metri slm, sede storica di Coppa del Mondo e delle prossime Olimpiadi Invernali Milano Cortina 2026.",
    description_en: "Lake loop and tracks of the Südtirol Arena in Antholz at 1,640 meters altitude, historic Biathlon World Cup venue and future host of the Milano Cortina 2026 Winter Olympics.",
    pisteText_de: "Seerunde und Arena-Loipen",
    pisteText_it: "Anello del Lago e piste Südtirol Arena",
    pisteText_en: "Lake Loop and Südtirol Arena tracks",
    openingGuarantee_de: "Schneegarantie und perfekte Loipen mit hohem olympischen Standard ab dem späten Herbst mit bester Betreuung.",
    openingGuarantee_it: "Innevamento garantito e piste perfette ad alto standard olimpico dall'autunno inoltrato.",
    openingGuarantee_en: "Guaranteed snow and perfect tracks with high Olympic standards from late autumn.",
    scenicDetails_de: "Die Faszination des Langlaufs auf dem gefrorenen See am Fuße der mächtigen Gipfel des Naturparks Rieserferner-Ahrn.",
    scenicDetails_it: "Il fascino dello sci di fondo sul lago ghiacciato ai piedi delle imponenti vette del Parco Naturale Vedrette di Ries-Aurina.",
    scenicDetails_en: "The magic of cross-country skiing on the frozen lake at the foot of the imposing peaks of the Rieserferner-Ahrn Nature Park."
  },
  "antholz-oberrasen": {
    name_de: "Antholzertal - Rasen / Valle Anterselva",
    name_it: "Valle di Anterselva - Rasun",
    name_en: "Antholz Valley - Rasen",
    subName_de: "Talbodenloipe Oberrasen",
    subName_it: "Loipe Oberrasen di Fondovalle",
    subName_en: "Oberrasen Valley Bottom Track",
    description_de: "Flache und panoramische Talbodenloipe Oberrasen, ideal für Familien, Anfänger und für regenerierendes Langlaufen in der Sonne des Antholzertals.",
    description_it: "Tracciato pianeggiante e panoramico di fondovalle Loipe Oberrasen, ideale per famiglie, principianti e per lo sci rigenerante al sole della Valle di Anterselva.",
    description_en: "Flat and scenic valley bottom Loipe Oberrasen, ideal for families, beginners, and regenerating cross-country skiing under the sun of the Antholz Valley.",
    pisteText_de: "Talbodenloipe Oberrasen",
    pisteText_it: "Loipe Oberrasen - Fondovalle Valle di Anterselva",
    pisteText_en: "Loipe Oberrasen - Antholz Valley Floor",
    openingGuarantee_de: "Hervorragende technische Beschneiung und professionelle tägliche Pflege durch Dolomiti NordicSki.",
    openingGuarantee_it: "Ottimo innevamento programmato e manutenzione quotidiana professionale Dolomiti NordicSki.",
    openingGuarantee_en: "Excellent artificial snowmaking and professional daily maintenance by Dolomiti NordicSki.",
    scenicDetails_de: "Der breite und sonnige Talboden, gekrönt von der Alpenkulisse der Rieserferner-Gruppe.",
    scenicDetails_it: "L'ampio e soleggiato fondovalle coronato dallo scenario alpino delle Vedrette di Ries.",
    scenicDetails_en: "The wide and sunny valley floor crowned by the alpine scenery of the Rieserferner group."
  },
  "ahrntal-rein": {
    name_de: "Ahrntal - Rein in Taufers / Valle Aurina",
    name_it: "Valle Aurina - Riva di Tures",
    name_en: "Ahrntal Valley - Riva di Tures",
    subName_de: "Langlaufzentrum Rein in Taufers",
    subName_it: "Centro Fondo Riva di Tures",
    subName_en: "Rein in Taufers Cross-Country Center",
    description_de: "Höhenlanglaufzentrum in Rein in Taufers auf 1.600 Metern, umgeben von den Dreitausendern der Rieserferner-Gruppe, mit drei Loipenrunden für jedes technische Niveau.",
    description_it: "Centro fondo ad alta quota a Riva di Tures a 1.600 metri, circondato dalle cime di tremila metri del gruppo del Rieserferner, con tre anelli adatti a ogni livello tecnico.",
    description_en: "High-altitude cross-country center in Riva di Tures at 1,600 meters, surrounded by the three-thousand-meter peaks of the Rieserferner group, with three loops suitable for every technical level.",
    pisteText_de: "Runden Angerer, Bach und Gasteiger",
    pisteText_it: "Piste del Centro Fondo Rein: Angerer, Bach e Gasteiger",
    pisteText_en: "Rein Center Tracks: Angerer, Bach and Gasteiger",
    openingGuarantee_de: "Schneegarantie ab Anfang Dezember dank der günstigen Lage und der großen Höhe mit bester täglicher Spurpflege.",
    openingGuarantee_it: "Innevamento garantito da inizio dicembre grazie alla favorevole esposizione e alla quota elevata.",
    openingGuarantee_en: "Guaranteed snow from the beginning of December thanks to favorable exposure and high altitude.",
    scenicDetails_de: "Herrliche Ausblicke auf den mächtigen Gipfel des Hochgalls und die umliegenden Gletscher.",
    scenicDetails_it: "Splendidi scorci sulla imponente vetta del Monte Collalto (Hochgall) e i ghiacciai circostanti.",
    scenicDetails_en: "Splendid views of the imposing peak of Mount Collalto (Hochgall) and the surrounding glaciers."
  },
  "ahrntal-kasern": {
    name_de: "Ahrntal - Kasern / Valle Aurina",
    name_it: "Valle Aurina - Casere",
    name_en: "Ahrntal Valley - Casere",
    subName_de: "Sonnenloipe Kasern",
    subName_it: "Pista del Sole di Casere",
    subName_en: "Kasern Sun Track",
    description_de: "Die Sonnenloipe von Kasern am nördlichsten Rand Italiens im Naturpark Rieserferner-Ahrn, ein außergewöhnlich panoramischer und sonniger Rundkurs.",
    description_it: "La pista del sole di Casere, all'estremo orlo settentrionale d'Italia nel Parco Naturale Vedrette di Ries-Aurina, un tracciato straordinariamente panoramico e soleggiato.",
    description_en: "The sun track of Casere, at the northernmost edge of Italy in the Rieserferner-Ahrn Nature Park, an extraordinarily panoramic and sunny track.",
    pisteText_de: "Sonnenloipe im Talschluss",
    pisteText_it: "Sonnenloipe (Pista del Sole di Casere)",
    pisteText_en: "Sonnenloipe (Sun Track Casere)",
    openingGuarantee_de: "Verlängerte Saison mit hervorragender Naturschneedecke von Beginn des Winters bis weit in den Frühling hinein.",
    openingGuarantee_it: "Stagione prolungata con innevamento naturale eccellente da inizio inverno fino a primavera inoltrata.",
    openingGuarantee_en: "Extended season with excellent natural snow cover from early winter until late spring.",
    scenicDetails_de: "Idyllische Almbauernhöfe im Talschluss, Lärchenwälder und die historische Heilig-Geist-Kirche im Hintergrund.",
    scenicDetails_it: "Suggestivi masi alpini di fondovalle, boschi di larici e la storica chiesetta di Santo Spirito sullo sfondo.",
    scenicDetails_en: "Charming alpine farms at the head of the valley, larch forests, and the historic Holy Spirit church in the background."
  },
  "seiser-gardena": {
    name_de: "Gröden - Monte Pana / Val Gardena",
    name_it: "Val Gardena - Monte Pana",
    name_en: "Val Gardena - Monte Pana",
    subName_de: "Langlaufzentrum Monte Pana",
    subName_it: "Centro Fondo Monte Pana",
    subName_en: "Monte Pana Cross-Country Center",
    description_de: "Die anspruchsvollen Strecken des Langlaufzentrums Monte Pana in Gröden, mit fordernden Loipen, die sich durch dichte Wälder und vorbei an spektakulären Ausblicken auf den Langkofel schlängeln.",
    description_it: "I tecnicissimi percorsi del Centro Fondo Monte Pana in Val Gardena, con anelli impegnativi che si snodano tra fitti boschi e spettacolari scorci sul Sassolungo.",
    description_en: "The highly technical routes of the Monte Pana Cross-Country Center in Val Gardena, with challenging loops winding through dense forests and offering spectacular views of the Sassolungo.",
    pisteText_de: "Monte Pana Loipen & Verbindungen",
    pisteText_it: "Piste del Centro Fondo Monte Pana e collegamento Alpe di Siusi",
    pisteText_en: "Monte Pana Tracks & Seiser Alm connecting track",
    openingGuarantee_de: "Tadellose Präparierung mit modernen Pistenbullys und garantierter technischer Beschneiung für perfekten Langlauf.",
    openingGuarantee_it: "Preparazione impeccabile con moderni battipista e innevamento tecnico programmato garantito.",
    openingGuarantee_en: "Impeccable preparation with modern groomers and guaranteed artificial snowmaking.",
    scenicDetails_de: "Die majestätischen Dolomitenriesen des Lang- und Plattkofels, die das Plateau dominieren.",
    scenicDetails_it: "I maestosi colossi dolomitici del Sassolungo e del Sassopiatto che dominano l'altopiano.",
    scenicDetails_en: "The majestic dolomite colossi of Sassolungo and Sassopiatto dominating the plateau."
  },
  "seiser-wolfsbuehl": {
    name_de: "Seiser Alm / Alpe di Siusi",
    name_it: "Alpe di Siusi / Seiser Alm",
    name_en: "Seiser Alm / Alpe di Siusi",
    subName_de: "Wolfsbühl Loipe (Compatsch - Ritsch)",
    subName_it: "Pista Wolfsbühl (Compatsch - Ritsch)",
    subName_en: "Wolfsbühl Track (Compatsch - Ritsch)",
    description_de: "Kartierung der wunderschönen Wolfsbühl-Loipe auf der Seiser Alm, der größten Hochalm Europas, eine sonnige und sanft hügelige Spur für Jedermann.",
    description_it: "Mappatura della splendida pista Wolfsbühl sull'Alpe di Siusi, l'altopiano d'alta quota più grande d'Europa, un tracciato soleggiato e dalle pendenze dolci adatto a tutti.",
    description_en: "Mapping of the beautiful Wolfsbühl track on the Seiser Alm, the largest high-altitude alpine meadow in Europe, a sunny and gently sloping track suitable for everyone.",
    pisteText_de: "Ritsch - Wolfsbühl - Compatsch",
    pisteText_it: "Ritsch - Wolfsbühl - Compatsch",
    pisteText_en: "Ritsch - Wolfsbühl - Compatsch",
    openingGuarantee_de: "Tägliche perfekte Präparierung nach hohem Standard und eine sehr lange, sonnige Saison garantiert.",
    openingGuarantee_it: "Perfetta battitura quotidiana ad alto standard e lunghissima stagione soleggiata garantita.",
    openingGuarantee_en: "Perfect daily grooming of high standard and a very long sunny season guaranteed.",
    scenicDetails_de: "360-Grad-Blick auf den Schlern, die Sella-Gruppe und die wichtigsten umliegenden Dolomitengipfel.",
    scenicDetails_it: "Visuale a 360 gradi sullo Sciliar, il Sella e le principali cime dolomitiche circostanti.",
    scenicDetails_en: "Visuale a 360 gradi sullo Sciliar, il Sella e le principali cime dolomitiche circostanti."
  }
};

// Helper functions for localized fields
const initializeLocalizedTracks = (rawTracks: Track[]): Track[] => {
  return rawTracks.map(track => {
    const staticTrans = staticTrackTranslations[track.id] || {
      name_de: "", name_it: "", name_en: "",
      subName_de: "", subName_it: "", subName_en: "",
      description_de: "", description_it: "", description_en: "",
      pisteText_de: "", pisteText_it: "", pisteText_en: "",
      openingGuarantee_de: "", openingGuarantee_it: "", openingGuarantee_en: "",
      scenicDetails_de: "", scenicDetails_it: "", scenicDetails_en: "",
    };
    return {
      ...track,
      gpxUrls: track.gpxUrls || (track as any).gpx_urls || [],
      name_it: track.name_it || staticTrans.name_it || track.name || "",
      name_de: track.name_de || staticTrans.name_de || track.name || "",
      name_en: track.name_en || staticTrans.name_en || track.name || "",
      
      subName_it: track.subName_it || staticTrans.subName_it || track.subName || "",
      subName_de: track.subName_de || staticTrans.subName_de || track.subName || "",
      subName_en: track.subName_en || staticTrans.subName_en || track.subName || "",
      
      description_it: track.description_it || staticTrans.description_it || track.description || "",
      description_de: track.description_de || staticTrans.description_de || track.description || "",
      description_en: track.description_en || staticTrans.description_en || track.description || "",
      
      openingGuarantee_it: track.openingGuarantee_it || staticTrans.openingGuarantee_it || track.openingGuarantee || "",
      openingGuarantee_de: track.openingGuarantee_de || staticTrans.openingGuarantee_de || track.openingGuarantee || "",
      openingGuarantee_en: track.openingGuarantee_en || staticTrans.openingGuarantee_en || track.openingGuarantee || "",
      
      scenicDetails_it: track.scenicDetails_it || staticTrans.scenicDetails_it || track.scenicDetails || "",
      scenicDetails_de: track.scenicDetails_de || staticTrans.scenicDetails_de || track.scenicDetails || "",
      scenicDetails_en: track.scenicDetails_en || staticTrans.scenicDetails_en || track.scenicDetails || "",

      pisteText_it: track.pisteText_it || staticTrans.pisteText_it || track.pisteText || "",
      pisteText_de: track.pisteText_de || staticTrans.pisteText_de || track.pisteText || "",
      pisteText_en: track.pisteText_en || staticTrans.pisteText_en || track.pisteText || "",
      
      segments: (track.segments || []).map((seg: any) => ({
        ...seg,
        label_it: seg.label_it || seg.label || "",
        label_de: seg.label_de || seg.label || "",
        label_en: seg.label_en || seg.label || "",
        
        tag_it: seg.tag_it || seg.tag || "",
        tag_de: seg.tag_de || seg.tag || "",
        tag_en: seg.tag_en || seg.tag || "",
        
        highlight_descrizione_visiva_it: seg.highlight_descrizione_visiva_it || seg.highlight_descrizione_visiva || "",
        highlight_descrizione_visiva_de: seg.highlight_descrizione_visiva_de || seg.highlight_descrizione_visiva || "",
        highlight_descrizione_visiva_en: seg.highlight_descrizione_visiva_en || seg.highlight_descrizione_visiva || "",
        
        perche_tenerlo_it: seg.perche_tenerlo_it || seg.perche_tenerlo || "",
        perche_tenerlo_de: seg.perche_tenerlo_de || seg.perche_tenerlo || "",
        perche_tenerlo_en: seg.perche_tenerlo_en || seg.perche_tenerlo || "",

        detailedInfo_it: seg.detailedInfo_it || seg.detailedInfo || "",
        detailedInfo_de: seg.detailedInfo_de || seg.detailedInfo || "",
        detailedInfo_en: seg.detailedInfo_en || seg.detailedInfo || "",

        imageName_it: seg.imageName_it || seg.imageName || "",
        imageName_de: seg.imageName_de || seg.imageName || "",
        imageName_en: seg.imageName_en || seg.imageName || "",

        videoUrl_it: seg.videoUrl_it || seg.videoUrl || "",
        videoUrl_de: seg.videoUrl_de || seg.videoUrl || "",
        videoUrl_en: seg.videoUrl_en || seg.videoUrl || "",

        // Multiple supports mapped cleanly from array fields or string split fallbacks
        imageNames_it: getAsArray(seg.imageNames_it || seg.imageNames || seg.imageName_it || (seg.imageName ? [seg.imageName] : [])),
        imageNames_de: getAsArray(seg.imageNames_de || seg.imageNames || seg.imageName_de || (seg.imageName ? [seg.imageName] : [])),
        imageNames_en: getAsArray(seg.imageNames_en || seg.imageNames || seg.imageName_en || (seg.imageName ? [seg.imageName] : [])),
        
        videoUrls_it: getAsArray(seg.videoUrls_it || seg.videoUrls || seg.videoUrl_it || (seg.videoUrl ? [seg.videoUrl] : [])),
        videoUrls_de: getAsArray(seg.videoUrls_de || seg.videoUrls || seg.videoUrl_de || (seg.videoUrl ? [seg.videoUrl] : [])),
        videoUrls_en: getAsArray(seg.videoUrls_en || seg.videoUrls || seg.videoUrl_en || (seg.videoUrl ? [seg.videoUrl] : []))
      })),

      hotspots: (track.hotspots || []).map((hs: any) => ({
        ...hs,
        name_it: hs.name_it || hs.name || "",
        name_de: hs.name_de || hs.name || "",
        name_en: hs.name_en || hs.name || "",

        infoText_it: hs.infoText_it || hs.infoText || "",
        infoText_de: hs.infoText_de || hs.infoText || "",
        infoText_en: hs.infoText_en || hs.infoText || "",

        detailedInfo_it: hs.detailedInfo_it || hs.detailedInfo || "",
        detailedInfo_de: hs.detailedInfo_de || hs.detailedInfo || "",
        detailedInfo_en: hs.detailedInfo_en || hs.detailedInfo || "",

        imageName_it: hs.imageName_it || hs.imageName || "",
        imageName_de: hs.imageName_de || hs.imageName || "",
        imageName_en: hs.imageName_en || hs.imageName || "",

        videoUrl_it: hs.videoUrl_it || hs.videoUrl || "",
        videoUrl_de: hs.videoUrl_de || hs.videoUrl || "",
        videoUrl_en: hs.videoUrl_en || hs.videoUrl || "",

        // Multiple supports mapped cleanly from array fields or string split fallbacks
        imageNames_it: getAsArray(hs.imageNames_it || hs.imageNames || hs.imageName_it || (hs.imageName ? [hs.imageName] : [])),
        imageNames_de: getAsArray(hs.imageNames_de || hs.imageNames || hs.imageName_de || (hs.imageName ? [hs.imageName] : [])),
        imageNames_en: getAsArray(hs.imageNames_en || hs.imageNames || hs.imageName_en || (hs.imageName ? [hs.imageName] : [])),

        videoUrls_it: getAsArray(hs.videoUrls_it || hs.videoUrls || hs.videoUrl_it || (hs.videoUrl ? [hs.videoUrl] : [])),
        videoUrls_de: getAsArray(hs.videoUrls_de || hs.videoUrls || hs.videoUrl_de || (hs.videoUrl ? [hs.videoUrl] : [])),
        videoUrls_en: getAsArray(hs.videoUrls_en || hs.videoUrls || hs.videoUrl_en || (hs.videoUrl ? [hs.videoUrl] : []))
      }))
    };
  });
};

const uiTranslations = {
  DE: {
    selectTrack: "Strecke Auswählen",
    navMapped: "Durchsuchen Sie die kartierten und bereiten Strecken",
    segments: "Segmente",
    editSegment: "Segment Bearbeiten",
    hotspots: "360° Hotspots",
    notesInfo: "Hinweise & Info",
    interactiveTab: "Interaktiv",
    jsonTab: "JSON Exportieren",
    importTab: "JSON Importieren / Laden",
    interregBar: "Interreg VI-A Italien – Österreich 2021–2027: CLLD-Strategie Dolomiti Live",
    projectNo: "Mittleres Projekt Nr.",
    videoPreview: "Video-Vorschau",
    copyJson: "Nur JSON kopieren",
    copiedText: "JSON kopiert!",
    lastUpdate: "Letztes Update",
    author: "Autor",
    version: "Version",
    logbookTitle: "Änderungsprotokoll (Logbook)",
    addLogEntry: "Log-Eintrag hinzufügen",
    newSegmentBtn: "Neues Segment erstellen",
    deleteSegmentBtn: "Segment löschen",
    contentLanguage: "Inhaltssprache bearbeiten",
    saveSuccess: "JSON erfolgreich angewendet!",
    importTitle: "JSON-Daten Importieren / Laden",
    importDesc: "Synchronisieren Sie Streckenänderungen oder das gesamte Netzwerk durch Hochladen einer aktualisierten JSON-Datei.",
    dragDropTip: "Tipp: Ziehen Sie die Segmente per Drag & Drop, um ihre Reihenfolge zu ändern.",
    workNotesLabel: "Arbeitsnotizen",
    openingLabel: "Garantierte Öffnung & Qualität",
    scenicLabel: "Landschaftliche Details",
    noHotspots: "Keine Hotspots konfiguriert.",
    addHotspotBtn: "Hotspot hinzufügen",
    noSegmentSelected: "Wählen Sie zuerst ein Segment aus der Liste aus, um es zu bearbeiten.",
    saveRealtime: "Echtzeit-Speicherung",
    labelField: "Titel / Label",
    startField: "Start (Sekunden)",
    endField: "Ende (Sekunden)",
    descField: "Visuelle Beschreibung",
    reasonField: "Warum im Schnitt behalten",
    confidenceField: "Konfidenzniveau",
    placeholderPiste: "Warten auf Daten",
    placeholderDesc: "Wir haben die Architektur vorbereitet, um alle 10 Pisten von Dolomiti NordicSki aufzunehmen.",
    structureLabel: "Struktur des Erzählfadens",
    licenseLabel: "Nutzungslizenz",
    allTracks: "Alle Strecken",
    projectExportBtn: "Komplettes Projekt exportieren",
    singleTrackExportBtn: "Einzelne Strecke exportieren",
    logAuthorLabel: "Autor der Änderung",
    logDescLabel: "Beschreibung der vorgenommenen Änderungen",
    addLogSuccess: "Log-Eintrag hinzugefügt!",
    authorPlaceholder: "Ihr Name oder Firmenname",
    descPlaceholder: "Was wurde in diesem Update geändert?",
    selectDetail: "Wählen Sie ein Element aus, um Details anzuzeigen",
    time6x: "Zeit 6x",
    nonPresente: "NICHT VORHANDEN",
    viewSegment: "Segment ansehen",
    segmentoAttivo: "Aktives Segment",
    durataTotale: "Gesamtdauer",
    velocita: "Geschwindigkeit",
    accelerato6x: "6x Beschleunigt",
    garanziaQualitaTitle: "Garantie & Pistenqualitätsinfo",
    garanziaApertura: "Garantierte Öffnung",
    scenarioPaesaggio: "Szenario & Landschaft",
    foto360VirtualTour: "360° Foto Virtual Tour",
    cliccaSaltare: "Klicken Sie, um zur entsprechenden Sekunde zu springen",
    nessunHotspotConfigurato: "Keine 360° Hotspots für diese Strecke konfiguriert. Verwenden Sie den Tab '360° Hotspots', um einen hinzuzufügen!",
    linkVirtualTour: "Link zur Virtual Tour",
    apriFoto360: "360° Foto öffnen",
    analisiConclusa: "Analyse Abgeschlossen",
    dettaglioSegmento: "Segmentdetail",
    filoNarrativo: "Erzählfaden",
    descrizioneVisiva: "Visuelle Beschreibung",
    percheTenerlo: "Warum im Schnitt behalten",
    attesaLimiteAttenzione: "Achtung: Empfohlene Grenze von 3 realen Minuten überschritten!",
    attesaLimiteConforme: "Entspricht dem Limit von 3 realen Minuten",
    dittaRichiede: "Das Unternehmen verlangt, dass die 360-Clips maximal 3 reale Minuten (180 Sekunden effektives Skifahren) dauern.",
    durataYouTube: "Dauer auf YouTube (6x):",
    tempoRealeEquivalente: "Äquivalente Echtzeit (1x):",
    minutiRealiEsecuzione: "min und",
    avvisoSuperatoLimiti: "⚠️ Da das Segment auf YouTube länger als 30s dauert, überschreitet der entsprechende reale Clip 3 Minuten (gleich ",
    avvisoConformeLimiti: "✅ Das Segment entspricht weniger als 3 realen Minuten Aufnahmezeit (entspricht maximal 30s YouTube-Video bei 6x). Es ist bereit für die Bearbeitung!",
    infoMediaApprofondimento: "Zusätzliche Informationen & Medien",
    fotoCollegate: "Verknüpfte Fotos:",
    videoLink: "Videos und Links:",
    durataClipYouTube: "Dauer des YouTube-Clips:",
    confidenza: "Konfidenz:",
    hotspotAttivo: "360° Hotspot Aktiv",
    dettaglioHotspot: "Hotspot-Detail",
    linkVirtualTour360: "Link 360° Virtual Tour",
    visualizzaPanoee: "In 360° auf Panoee ansehen",
    infoClimaticaTecnica: "Klima- & Technische Information DNS",
    dettagliApprofondimenti: "Details & Vertiefungen",
    aggiungiHotspotManuale: "Manuellen 360° Hotspot hinzufügen",
    nomeSegnaletica: "Name oder Beschilderung",
    tempoTrigger: "Trigger-Zeit (Sek.)",
    pista: "Piste",
    linkFoto360: "360°-Foto-Link (Panoee)",
    aggiungiHotspotA: "Hotspot hinzufügen zu",
    noteLavoroPista: "Arbeitsnotizen für diese Piste",
    notePlaceholder: "Tragen Sie hier Ihre Arbeitsnotizen für diese Piste ein. Sie werden im Status gespeichert und zusammen mit dem JSON exportiert...",
    modificaTestoGaranzia: "Garantietext für Pistenöffnung bearbeiten",
    comeFunzionaExport: "Wie funktioniert der Export?",
    exportSpiegazione: "Jede hier vorgenommene Änderung an den Segmenten oder Hotspots wird im Anwendungsstatus gespeichert. Sie können auf \"Nur JSON kopieren\" klicken oder oben auf die Registerkarte \"JSON Export\" gehen, um die gesamte strukturierte Datei mit Ihren aktualisierten Notizen und Hotspots zu kopieren.",
    esportazioneJson: "JSON Export",
    conformeSchemaRichiesto: "Entspricht dem geforderten Schema, enthält Arbeitsnotizen und 360° Virtual Tour Hotspots."
  },
  IT: {
    selectTrack: "Seleziona Pista",
    navMapped: "Naviga tra i tracciati mappati e pronti",
    segments: "Segmenti",
    editSegment: "Modifica Segmento",
    hotspots: "Hotspots 360°",
    notesInfo: "Note & Info",
    interactiveTab: "Interattivo",
    jsonTab: "Esporta JSON",
    importTab: "Carica/Importa JSON",
    interregBar: "Interreg VI-A Italia – Austria 2021–2027: strategia-CLLD Dolomiti Live",
    projectNo: "Progetto Medio n.",
    videoPreview: "Anteprima Video",
    copyJson: "Copia SOLO JSON",
    copiedText: "JSON Copiato!",
    lastUpdate: "Ultimo Aggiornamento",
    author: "Autore",
    version: "Versione",
    logbookTitle: "Registro delle Modifiche (Logbook)",
    addLogEntry: "Aggiungi voce al log",
    newSegmentBtn: "Crea Nuovo Segmento",
    deleteSegmentBtn: "Elimina Segmento",
    contentLanguage: "Lingua dei Contenuti",
    saveSuccess: "JSON applicato con successo!",
    importTitle: "Importazione / Caricamento Dati JSON",
    importDesc: "Sincronizza le modifiche del tracciato o l'intera rete di piste caricando un file JSON aggiornato.",
    dragDropTip: "Consiglio: trascina i segmenti (Drag & Drop) per riordinarli gerarchicamente.",
    workNotesLabel: "Note di Lavoro",
    openingLabel: "Garanzia di Apertura e Qualità",
    scenicLabel: "Dettagli Paesaggistici",
    noHotspots: "Nessun hotspot configurato.",
    addHotspotBtn: "Aggiungi Hotspot",
    noSegmentSelected: "Seleziona prima un segmento dal tab 'Segmenti' per modificarlo.",
    saveRealtime: "Salvataggio real-time",
    labelField: "Titolo / Etichetta",
    startField: "Inizio (Secondi)",
    endField: "Fine (Secondi)",
    descField: "Descrizione Visiva",
    reasonField: "Perché tenerlo nel montaggio",
    confidenceField: "Livello Confidenza",
    placeholderPiste: "Pista in attesa di dati",
    placeholderDesc: "Ho preparato l'architettura a schede per ospitare tutte le 10 piste del Dolomiti NordicSki.",
    structureLabel: "Struttura del Filo Narrativo",
    licenseLabel: "Licenza d'Uso",
    allTracks: "Tutte le piste",
    projectExportBtn: "Esporta Progetto Completo",
    singleTrackExportBtn: "Esporta Pista Singola",
    logAuthorLabel: "Autore della Modifica",
    logDescLabel: "Descrizione delle modifiche apportate",
    addLogSuccess: "Voce aggiunta al logbook!",
    authorPlaceholder: "Tuo nome o nome ditta",
    descPlaceholder: "Cosa è stato modificato in questo aggiornamento?",
    selectDetail: "Seleziona un elemento per visualizzarne i dettagli",
    time6x: "Tempo 6x",
    nonPresente: "NON PRESENTE",
    viewSegment: "Vedi segmento",
    segmentoAttivo: "Segmento Attivo",
    durataTotale: "Durata Totale",
    velocita: "Velocità",
    accelerato6x: "Accelerato 6x",
    garanziaQualitaTitle: "Garanzia & Info di Qualità Pista",
    garanziaApertura: "Garanzia Apertura",
    scenarioPaesaggio: "Scenario & Paesaggio",
    foto360VirtualTour: "Foto 360° Virtual Tour",
    cliccaSaltare: "Clicca per saltare al secondo corrispondente",
    nessunHotspotConfigurato: "Nessun hotspot 360° configurato per questa pista. Usa il tab 'Hotspots 360°' per aggiungerne uno!",
    linkVirtualTour: "Link virtual tour",
    apriFoto360: "Apri Foto 360°",
    analisiConclusa: "Analisi Conclusa",
    dettaglioSegmento: "Dettaglio Segmento",
    filoNarrativo: "Filo Narrativo",
    descrizioneVisiva: "Descrizione Visiva",
    percheTenerlo: "Perché tenerlo nel montaggio",
    attesaLimiteAttenzione: "Attenzione: Limite consigliato 3 minuti reali superato!",
    attesaLimiteConforme: "Conforme al limite di 3 minuti reali",
    dittaRichiede: "La ditta richiede che le clip 360 durino al massimo 3 minuti reali (180 secondi di sciata effettiva).",
    durataYouTube: "Durata su YouTube (6x):",
    tempoRealeEquivalente: "Tempo Reale Equivalente (1x):",
    minutiRealiEsecuzione: "min e",
    avvisoSuperatoLimiti: "⚠️ Poiché il segmento dura più di 30s su YouTube, la clip reale corrispondente supera i 3 minuti (pari a ",
    avvisoConformeLimiti: "✅ Il segmento corrisponde a meno di 3 minuti reali di ripresa (pari a massimo 30s di video YouTube a 6x). È pronto per il montaggio!",
    infoMediaApprofondimento: "Informazioni & Media di Approfondimento",
    fotoCollegate: "Foto collegate:",
    videoLink: "Video e Link:",
    durataClipYouTube: "Durata clip su YouTube:",
    confidenza: "Confidenza:",
    hotspotAttivo: "Hotspot 360° Attivo",
    dettaglioHotspot: "Dettaglio Hotspot",
    linkVirtualTour360: "Link Virtual Tour 360°",
    visualizzaPanoee: "Visualizza in 360° su Panoee",
    infoClimaticaTecnica: "Informazione Climatica & Tecnica DNS",
    dettagliApprofondimenti: "Dettagli & Approfondimenti",
    aggiungiHotspotManuale: "Aggiungi Hotspot 360° Manuale",
    nomeSegnaletica: "Nome o Segnaletica",
    tempoTrigger: "Tempo di Trigger (sec)",
    pista: "Pista",
    linkFoto360: "Link Foto 360° (Panoee)",
    aggiungiHotspotA: "Aggiungi Hotspot a",
    noteLavoroPista: "Note di lavoro di questa pista",
    notePlaceholder: "Inserisci qui le tue note di lavoro per questa pista, verranno conservate nello stato ed esportate insieme al JSON...",
    modificaTestoGaranzia: "Modifica Testo Garanzia Apertura",
    comeFunzionaExport: "Come funziona l'export?",
    exportSpiegazione: "Qualsiasi modifica effettuata qui, nei segmenti o negli hotspots, è salvata nello stato dell'applicazione. Puoi cliccare su \"Copia SOLO JSON\" o andare sul tab \"JSON Export\" in alto per copiare l'intero file strutturato con le tue note e i tuoi hotspot aggiornati.",
    esportazioneJson: "Esportazione JSON",
    conformeSchemaRichiesto: "Conforme allo schema richiesto, include note di lavoro e hotspots 360° virtual tour."
  }
};

// Helper to resolve public assets correctly on GitHub Pages and relative subpaths
export function resolveAssetUrl(url: string): string {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  const cleanPath = url.startsWith('/') ? url.slice(1) : url;
  const baseUrl = (((import.meta as any).env?.BASE_URL) || './').replace(/\/$/, '');
  return `${baseUrl}/${cleanPath}`;
}

// DolomitiLogo high-contrast vector wordmark and cross-country ski path matching the official PDF branding
export function DolomitiLogo({ className = "h-6" }: { className?: string }) {
  const logoUrl = resolveAssetUrl('/dolomiti-nordicski-logo-negativ-2025.png');
  return (
    <img 
      src={logoUrl} 
      alt="Dolomiti NordicSki Logo" 
      className={`${className} shrink-0 object-contain`}
      style={{ display: 'inline-block', verticalAlign: 'middle', maxWidth: '160px', width: 'auto', height: 'auto' }}
    />
  );
}

interface MultiInputProps {
  label: string;
  items: string[];
  onChange: (newItems: string[]) => void;
  placeholder: string;
}

const MultiInput: React.FC<MultiInputProps> = ({ label, items, onChange, placeholder }) => {
  const [newValue, setNewValue] = useState("");
  
  const handleAdd = () => {
    if (newValue.trim()) {
      onChange([...items, newValue.trim()]);
      setNewValue("");
    }
  };

  const handleRemove = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const handleUpdateItem = (index: number, val: string) => {
    onChange(items.map((item, i) => i === index ? val : item));
  };

  return (
    <div className="space-y-2 bg-slate-950/40 p-3 rounded-xl border border-slate-800/40">
      <label className="block text-[10px] text-[#AAD0D1] font-semibold uppercase tracking-wider mb-1.5 flex justify-between items-center">
        <span>{label}</span>
        <span className="text-[9px] text-slate-500 font-normal font-mono">({items.length} inseriti)</span>
      </label>
      {items.length > 0 && (
        <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1 mb-2">
          {items.map((item, index) => (
            <div key={index} className="flex items-center gap-1.5">
              <input
                type="text"
                value={item}
                onChange={(e) => handleUpdateItem(index, e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded px-2 py-1 text-[11px] text-white focus:border-[#AAD0D1] focus:outline-none font-mono"
                placeholder={placeholder}
              />
              <button
                type="button"
                onClick={() => handleRemove(index)}
                className="p-1 rounded bg-red-950/20 text-red-400 hover:bg-red-900/30 border border-red-900/20 transition-all shrink-0"
                title="Rimuovi"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
      <div className="flex gap-1.5">
        <input
          type="text"
          value={newValue}
          onChange={(e) => setNewValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleAdd();
            }
          }}
          className="flex-1 bg-slate-950 border border-slate-800 rounded px-2.5 py-1 text-[11px] text-white focus:border-[#AAD0D1] focus:outline-none font-mono"
          placeholder={placeholder}
        />
        <button
          type="button"
          onClick={handleAdd}
          className="bg-[#0D4D5E] hover:bg-[#083845] border border-[#417483]/30 px-3 py-1.5 rounded text-white font-bold text-xs flex items-center gap-1 transition-colors shrink-0"
        >
          <Plus className="w-3 h-3" />
          <span>Aggiungi</span>
        </button>
      </div>
    </div>
  );
};

const LOCAL_STORAGE_KEY = 'dns_tracks_data_v3';

export default function App() {
  const [tracks, setTracks] = useState<Track[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return initializeLocalizedTracks(parsed);
        }
      }
    } catch (e) {
      console.error("LocalStorage load error", e);
    }
    return initializeLocalizedTracks(initialTracksData);
  });

  const [selectedTrackId, setSelectedTrackId] = useState<string>("val-casies");
  const [selectedSegmentId, setSelectedSegmentId] = useState<string | null>("L09-01a");
  const [copied, setCopied] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>("00:00");
  const [activeTab, setActiveTab] = useState<'interactive' | 'json' | 'import'>('interactive');
  const [rightColumnTab, setRightColumnTab] = useState<'segments' | 'edit-segment' | 'hotspots' | 'notes'>('segments');
  const [newHotspotName, setNewHotspotName] = useState<string>("");
  const [newHotspotSec, setNewHotspotSec] = useState<number>(10);
  const [newHotspotUrl, setNewHotspotUrl] = useState<string>("https://tour.panoee.net/69ef35dcba25600ce14ff749/img_20260209_101645_00_024");
  
  // Interface Language & Content Language states
  const [uiLang, setUiLang] = useState<'DE' | 'IT'>('DE');
  const [contentEditingLang, setContentEditingLang] = useState<'de' | 'it' | 'en'>('de');

  // Metadata & Logbook states
  const [lastUpdated, setLastUpdated] = useState<string>(() => {
    try {
      const meta = localStorage.getItem(LOCAL_STORAGE_KEY + '_meta');
      if (meta) {
        const parsed = JSON.parse(meta);
        if (parsed.lastUpdated) return parsed.lastUpdated;
      }
    } catch (e) {}
    return "2026-06-26T03:12:51-07:00";
  });

  const [version, setVersion] = useState<string>("1.2.0");

  const [logbook, setLogbook] = useState<{
    timestamp: string;
    author: string;
    description: string;
    trackName: string;
  }[]>(() => {
    try {
      const meta = localStorage.getItem(LOCAL_STORAGE_KEY + '_meta');
      if (meta) {
        const parsed = JSON.parse(meta);
        if (Array.isArray(parsed.logbook) && parsed.logbook.length > 0) return parsed.logbook;
      }
    } catch (e) {}
    return [
      {
        timestamp: "2026-06-26T03:05:08-07:00",
        author: "Dolomiti NordicSki Team",
        description: "Configurato Alpe di Siusi – Wolfsbühl (Strada B) con 6 hotspot completi e segmentazione temporale.",
        trackName: "Alpe di Siusi – Wolfsbühl"
      },
      {
        timestamp: "2026-06-26T03:12:00-07:00",
        author: "AI Coding Assistant",
        description: "Integrato il pieno supporto multilingua (Tedesco prima, poi Italiano), drag-and-drop e logbook.",
        trackName: "Tutte le piste"
      }
    ];
  });

  // Firebase Sync state
  const [firebaseStatus, setFirebaseStatus] = useState<'connecting' | 'synced' | 'saving' | 'error'>('connecting');

  // Initial Real-time Sync with Firebase Firestore
  useEffect(() => {
    let initialSyncDone = false;

    const unsubscribeTracks = subscribeToTracks(
      (remoteTracks) => {
        if (remoteTracks.length === 0 && !initialSyncDone) {
          // If Firestore is empty on initial load, seed it
          saveAllToFirestore(tracks, { lastUpdated, version, logbook })
            .then(() => setFirebaseStatus('synced'))
            .catch(() => setFirebaseStatus('error'));
        } else if (remoteTracks.length > 0) {
          setTracks(initializeLocalizedTracks(remoteTracks));
          setFirebaseStatus('synced');
        }
        initialSyncDone = true;
      },
      (err) => {
        console.error("Firebase tracks sync error:", err);
        setFirebaseStatus('error');
      }
    );

    const unsubscribeMeta = subscribeToMetadata((meta) => {
      if (meta.lastUpdated) setLastUpdated(meta.lastUpdated);
      if (meta.version) setVersion(meta.version);
      if (Array.isArray(meta.logbook) && meta.logbook.length > 0) setLogbook(meta.logbook);
    });

    return () => {
      unsubscribeTracks();
      unsubscribeMeta();
    };
  }, []);

  // Auto-save to LocalStorage & Firebase Firestore on state changes
  useEffect(() => {
    // 1. LocalStorage backup
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tracks));
      localStorage.setItem(LOCAL_STORAGE_KEY + '_meta', JSON.stringify({
        lastUpdated,
        version,
        logbook
      }));
    } catch (e) {
      console.error("LocalStorage save error", e);
    }

    // 2. Debounced save to Firebase Firestore Cloud Database
    const timer = setTimeout(() => {
      setFirebaseStatus('saving');
      saveAllToFirestore(tracks, { lastUpdated, version, logbook })
        .then(() => setFirebaseStatus('synced'))
        .catch((e) => {
          console.error("Firebase auto-save error:", e);
          setFirebaseStatus('error');
        });
    }, 800);

    return () => clearTimeout(timer);
  }, [tracks, lastUpdated, version, logbook]);

  const handleResetLocalStorage = () => {
    if (window.confirm(uiLang === 'DE' ? "Möchten Sie alle Änderungen auf den Werkszustand zurücksetzen?" : "Vuoi ripristinare tutti i dati originali rimuovendo le tue modifiche dal LocalStorage?")) {
      try {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
        localStorage.removeItem(LOCAL_STORAGE_KEY + '_meta');
      } catch (e) {}
      setTracks(initializeLocalizedTracks(initialTracksData));
      setImportSuccess(uiLang === 'DE' ? "Daten auf Originalzustand im Code zurückgesetzt!" : "Dati ripristinati allo stato originale del codice!");
    }
  };

  const handleCopyForAiSync = () => {
    const syncPayload = {
      keyword: "SINCRONIZZA_CODICE_DNS",
      note: "Dati modificati dall'utente via UI LocalStorage pronti per aggiornare i file .ts della codebase",
      project_metadata: {
        lastUpdated: new Date().toISOString(),
        version,
        author: logAuthor || "Dolomiti NordicSki UI",
        logbook
      },
      tracks
    };

    navigator.clipboard.writeText(JSON.stringify(syncPayload, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
    setImportSuccess(uiLang === 'DE' ? "AI-Synchronisationsdaten in die Zwischenablage kopiert! In die Chatzeile einfügen und 'AGGIORNA CODICE' senden." : "Dati di Sincronizzazione AI copiati negli appunti! Incollali in chat e scrivi 'AGGIORNA CODICE'.");
  };

  const [logAuthor, setLogAuthor] = useState<string>("Dolomiti NordicSki Team");
  const [logDesc, setLogDesc] = useState<string>("");

  // JSON Import/Load state
  const [importText, setImportText] = useState<string>("");
  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccess, setImportSuccess] = useState<string | null>(null);

  const selectedTrack = tracks.find(t => t.id === selectedTrackId) || tracks[0];
  const selectedSegment = selectedTrack.segments.find(s => s.segment_id === selectedSegmentId) || null;

  // Translation helpers
  const getLoc = (key: keyof typeof uiTranslations['DE']) => {
    return uiTranslations[uiLang][key] || uiTranslations['IT'][key] || "";
  };

  const getLocValue = (obj: any, keyBase: string, targetLang: 'de' | 'it' | 'en') => {
    const langKey = `${keyBase}_${targetLang}`;
    if (obj && obj[langKey]) return obj[langKey];
    // fallback chains
    if (obj) {
      return obj[keyBase] || obj[`${keyBase}_it`] || obj[`${keyBase}_de`] || obj[`${keyBase}_en`] || "";
    }
    return "";
  };

  const getLocValueArray = (obj: any, keyBase: string, targetLang: 'de' | 'it' | 'en'): string[] => {
    const langKey = `${keyBase}_${targetLang}`;
    if (obj && Array.isArray(obj[langKey])) return obj[langKey];
    if (obj && obj[langKey]) return getAsArray(obj[langKey]);
    // fallback chains
    if (obj) {
      const fallback = obj[keyBase] || obj[`${keyBase}_it`] || obj[`${keyBase}_de`] || obj[`${keyBase}_en`] || [];
      return getAsArray(fallback);
    }
    return [];
  };

  const handleJsonImport = (rawJson: string) => {
    try {
      setImportError(null);
      setImportSuccess(null);
      if (!rawJson.trim()) {
        throw new Error("Il contenuto JSON è vuoto.");
      }
      const data = JSON.parse(rawJson);
      
      // Support for Project Export format (containing metadata and tracks)
      if (data.project_metadata && Array.isArray(data.piste || data.tracks)) {
        if (data.project_metadata.lastUpdated) setLastUpdated(data.project_metadata.lastUpdated);
        if (data.project_metadata.version) setVersion(data.project_metadata.version);
        if (Array.isArray(data.project_metadata.logbook)) {
          setLogbook(data.project_metadata.logbook);
        }
        
        const rawPiste = data.piste || data.tracks;
        const initialized = initializeLocalizedTracks(rawPiste);
        setTracks(initialized);
        setImportSuccess("Progetto completo caricato e sincronizzato! Logbook e metadati aggiornati.");
        if (initialized.length > 0) {
          setSelectedTrackId(initialized[0].id);
          if (initialized[0].segments.length > 0) {
            setSelectedSegmentId(initialized[0].segments[0].segment_id);
          }
        }
        return;
      }

      if (Array.isArray(data)) {
        // Full array of tracks
        const initialized = initializeLocalizedTracks(data);
        setTracks(initialized);
        setImportSuccess("Tutte le piste caricate e sincronizzate correttamente dal file JSON!");
        if (initialized.length > 0) {
          setSelectedTrackId(initialized[0].id);
          if (initialized[0].segments.length > 0) {
            setSelectedSegmentId(initialized[0].segments[0].segment_id);
          }
        }
      } else if (typeof data === 'object' && data !== null) {
        // Single track
        const trackId = data.pista_id || data.id;
        if (!trackId) {
          throw new Error("ID pista non trovato nel JSON (atteso 'pista_id' o 'id')");
        }

        const initializedSingle = initializeLocalizedTracks([data])[0];

        setTracks(prev => {
          const exists = prev.some(t => t.id === trackId);
          if (exists) {
            return prev.map(t => {
              if (t.id === trackId) {
                return initializedSingle;
              }
              return t;
            });
          } else {
            return [...prev, initializedSingle];
          }
        });

        setSelectedTrackId(trackId);
        if (initializedSingle.segments.length > 0) {
          setSelectedSegmentId(initializedSingle.segments[0].segment_id);
        }
        setImportSuccess(`Pista "${initializedSingle.name || trackId}" caricata ed aggiornata con successo!`);
      } else {
        throw new Error("Formato JSON non riconosciuto. Fornire un oggetto Pista valido, un array di Piste o un Progetto Completo.");
      }
    } catch (e: any) {
      setImportError(`Errore durante l'importazione: ${e.message}`);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === 'string') {
        setImportText(result);
        handleJsonImport(result);
      }
    };
    reader.onerror = () => {
      setImportError("Errore durante la lettura del file.");
    };
    reader.readAsText(file);
  };

  const handleTrackChange = (track: Track) => {
    setSelectedTrackId(track.id);
    if (track.segments.length > 0) {
      setSelectedSegmentId(track.segments[0].segment_id);
    } else {
      setSelectedSegmentId(null);
    }
  };

  const updateTrackField = (key: string, val: any) => {
    setTracks(prev => prev.map(t => {
      if (t.id === selectedTrackId) {
        return { ...t, [key]: val };
      }
      return t;
    }));
  };

  const updateTrackNotes = (notes: string) => {
    updateTrackField('workNotes', notes);
  };

  const updateTrackOpening = (val: string) => {
    updateTrackField('openingGuarantee', val);
  };

  const updateTrackGpxUrls = (urls: string[]) => {
    updateTrackField('gpxUrls', urls);
  };

  const updateSegment = (segmentId: string, updatedFields: Partial<Segment>) => {
    setTracks(prev => prev.map(t => {
      if (t.id !== selectedTrackId) return t;
      return {
        ...t,
        segments: t.segments.map(s => {
          if (s.segment_id !== segmentId) return s;
          const updated = { ...s, ...updatedFields };
          if (updated.start_sec !== null && updated.end_sec !== null) {
            updated.duration_sec = Math.max(0, updated.end_sec - updated.start_sec);
          } else {
            updated.duration_sec = 0;
          }
          return updated;
        })
      };
    }));
  };

  const addHotspot = (hotspot: Omit<Hotspot, 'id'>) => {
    const trackNum = selectedTrack.prefix ? selectedTrack.prefix.replace('L', '') : '09';
    const newId = `H${trackNum}-${Date.now().toString().slice(-4)}`;
    setTracks(prev => prev.map(t => {
      if (t.id !== selectedTrackId) return t;
      return {
        ...t,
        hotspots: [...t.hotspots, { 
          ...hotspot, 
          id: newId,
          name_it: hotspot.name,
          name_de: hotspot.name,
          name_en: hotspot.name,
          infoText_it: "",
          infoText_de: "",
          infoText_en: "",
          detailedInfo_it: "",
          detailedInfo_de: "",
          detailedInfo_en: "",
          imageName_it: "",
          imageName_de: "",
          imageName_en: "",
          videoUrl_it: "",
          videoUrl_de: "",
          videoUrl_en: ""
        }]
      };
    }));
  };

  const deleteHotspot = (hotspotId: string) => {
    setTracks(prev => prev.map(t => {
      if (t.id !== selectedTrackId) return t;
      return {
        ...t,
        hotspots: t.hotspots.filter(h => h.id !== hotspotId)
      };
    }));
  };

  const updateHotspot = (hotspotId: string, updatedFields: Partial<Hotspot>) => {
    setTracks(prev => prev.map(t => {
      if (t.id !== selectedTrackId) return t;
      return {
        ...t,
        hotspots: t.hotspots.map(h => {
          if (h.id !== hotspotId) return h;
          return { ...h, ...updatedFields };
        })
      };
    }));
  };

  const handleReorderSegments = (dragId: string, targetId: string) => {
    setTracks(prev => prev.map(t => {
      if (t.id !== selectedTrackId) return t;
      const items = [...t.segments];
      const dragIdx = items.findIndex(s => s.segment_id === dragId);
      const targetIdx = items.findIndex(s => s.segment_id === targetId);
      if (dragIdx === -1 || targetIdx === -1) return t;
      const [draggedItem] = items.splice(dragIdx, 1);
      items.splice(targetIdx, 0, draggedItem);
      return { ...t, segments: items };
    }));
    setLastUpdated(new Date().toISOString());
  };

  const handleCreateSegment = () => {
    const prefix = selectedTrack.prefix || "L09";
    const nextNum = selectedTrack.segments.length + 1;
    const newId = `${prefix}-${nextNum.toString().padStart(2, '0')}`;
    const newSeg: Segment = {
      segment_id: newId,
      label: "Neues Segment " + nextNum,
      tag: "Allgemein",
      start_sec: 0,
      end_sec: 10,
      duration_sec: 10,
      highlight_descrizione_visiva: "Neue visuelle Beschreibung",
      perche_tenerlo: "Grund im Schnitt zu behalten",
      // Initialize with localized keys
      label_de: "Neues Segment " + nextNum,
      label_it: "Nuovo Segmento " + nextNum,
      label_en: "New Segment " + nextNum,
      tag_de: "Allgemein",
      tag_it: "Generico",
      tag_en: "General",
      highlight_descrizione_visiva_de: "Neue visuelle Beschreibung",
      highlight_descrizione_visiva_it: "Nuova descrizione visiva",
      highlight_descrizione_visiva_en: "New visual description",
      perche_tenerlo_de: "Grund im Schnitt zu behalten",
      perche_tenerlo_it: "Motivazione per tenerlo nel montaggio",
      perche_tenerlo_en: "Reason to keep in the final cut",
      confidenza_1_5: 5
    };

    setTracks(prev => prev.map(t => {
      if (t.id !== selectedTrackId) return t;
      return {
        ...t,
        segments: [...t.segments, newSeg]
      };
    }));
    setSelectedSegmentId(newId);
    setRightColumnTab('edit-segment');
    setLastUpdated(new Date().toISOString());

    // Auto-log
    addAutoLog(`Created new segment ${newId}`, selectedTrack.name);
  };

  const handleDeleteSegment = (segId: string) => {
    setTracks(prev => prev.map(t => {
      if (t.id !== selectedTrackId) return t;
      return {
        ...t,
        segments: t.segments.filter(s => s.segment_id !== segId)
      };
    }));
    if (selectedSegmentId === segId) {
      const remaining = selectedTrack.segments.filter(s => s.segment_id !== segId);
      setSelectedSegmentId(remaining.length > 0 ? remaining[0].segment_id : null);
    }
    setLastUpdated(new Date().toISOString());

    // Auto-log
    addAutoLog(`Deleted segment ${segId}`, selectedTrack.name);
  };

  const addAutoLog = (desc: string, trackName: string) => {
    const newEntry = {
      timestamp: new Date().toISOString(),
      author: "Dolomiti NordicSki Team",
      description: desc,
      trackName: trackName
    };
    setLogbook(prev => [newEntry, ...prev]);
  };

  const handleManualLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logDesc.trim()) return;
    const newEntry = {
      timestamp: new Date().toISOString(),
      author: logAuthor.trim() || "Dolomiti NordicSki Team",
      description: logDesc.trim(),
      trackName: selectedTrack.name
    };
    setLogbook(prev => [newEntry, ...prev]);
    setLogDesc("");
    setLastUpdated(new Date().toISOString());
  };

  const [exportMode, setExportMode] = useState<'single' | 'project'>('single');

  const getSingleTrackJson = (track: Track) => {
    return JSON.stringify({
      pista_id: track.id,
      nome: track.name,
      sotto_nome: track.subName,
      video_id: track.videoId,
      titolo_video: track.videoTitle,
      durata_video: track.durationText,
      garanzia_apertura_qualita: track.openingGuarantee,
      dettagli_paesaggio: track.scenicDetails || "",
      note_di_lavoro: track.workNotes,
      gpx_urls: track.gpxUrls || [],
      
      // Localized track values
      name_de: track.name_de || "",
      name_it: track.name_it || "",
      name_en: track.name_en || "",
      subName_de: track.subName_de || "",
      subName_it: track.subName_it || "",
      subName_en: track.subName_en || "",
      description_de: track.description_de || "",
      description_it: track.description_it || "",
      description_en: track.description_en || "",
      pisteText_de: track.pisteText_de || "",
      pisteText_it: track.pisteText_it || "",
      pisteText_en: track.pisteText_en || "",
      openingGuarantee_de: track.openingGuarantee_de || "",
      openingGuarantee_it: track.openingGuarantee_it || "",
      openingGuarantee_en: track.openingGuarantee_en || "",
      scenicDetails_de: track.scenicDetails_de || "",
      scenicDetails_it: track.scenicDetails_it || "",
      scenicDetails_en: track.scenicDetails_en || "",

      segmenti: track.segments.map(s => ({
        segment_id: s.segment_id,
        label: s.label,
        tag: s.tag,
        start_sec: s.start_sec,
        end_sec: s.end_sec,
        duration_sec: s.duration_sec,
        highlight_descrizione_visiva: s.highlight_descrizione_visiva,
        perche_tenerlo: s.perche_tenerlo,
        confidenza_1_5: s.confidenza_1_5,
        detailedInfo: s.detailedInfo || "",
        imageName: s.imageName || "",
        videoUrl: s.videoUrl || "",
        imageNames: s.imageNames || [],
        videoUrls: s.videoUrls || [],
        
        // Localized segment values
        label_de: s.label_de || "",
        label_it: s.label_it || "",
        label_en: s.label_en || "",
        tag_de: s.tag_de || "",
        tag_it: s.tag_it || "",
        tag_en: s.tag_en || "",
        highlight_descrizione_visiva_de: s.highlight_descrizione_visiva_de || "",
        highlight_descrizione_visiva_it: s.highlight_descrizione_visiva_it || "",
        highlight_descrizione_visiva_en: s.highlight_descrizione_visiva_en || "",
        perche_tenerlo_de: s.perche_tenerlo_de || "",
        perche_tenerlo_it: s.perche_tenerlo_it || "",
        perche_tenerlo_en: s.perche_tenerlo_en || "",
        detailedInfo_de: s.detailedInfo_de || "",
        detailedInfo_it: s.detailedInfo_it || "",
        detailedInfo_en: s.detailedInfo_en || "",
        imageName_de: s.imageName_de || "",
        imageName_it: s.imageName_it || "",
        imageName_en: s.imageName_en || "",
        videoUrl_de: s.videoUrl_de || "",
        videoUrl_it: s.videoUrl_it || "",
        videoUrl_en: s.videoUrl_en || "",
        imageNames_de: s.imageNames_de || [],
        imageNames_it: s.imageNames_it || [],
        imageNames_en: s.imageNames_en || [],
        videoUrls_de: s.videoUrls_de || [],
        videoUrls_it: s.videoUrls_it || [],
        videoUrls_en: s.videoUrls_en || []
      })),
      hotspots_360: track.hotspots.map(h => ({
        hotspot_id: h.id,
        nome: h.name,
        trigger_secondo: h.trigger_sec,
        panoee_url: h.panoee_url,
        
        infoText: h.infoText || "",
        detailedInfo: h.detailedInfo || "",
        imageName: h.imageName || "",
        videoUrl: h.videoUrl || "",
        imageNames: h.imageNames || [],
        videoUrls: h.videoUrls || [],

        // Localized hotspots values
        name_de: h.name_de || "",
        name_it: h.name_it || "",
        name_en: h.name_en || "",
        infoText_de: h.infoText_de || "",
        infoText_it: h.infoText_it || "",
        infoText_en: h.infoText_en || "",
        detailedInfo_de: h.detailedInfo_de || "",
        detailedInfo_it: h.detailedInfo_it || "",
        detailedInfo_en: h.detailedInfo_en || "",
        imageName_de: h.imageName_de || "",
        imageName_it: h.imageName_it || "",
        imageName_en: h.imageName_en || "",
        videoUrl_de: h.videoUrl_de || "",
        videoUrl_it: h.videoUrl_it || "",
        videoUrl_en: h.videoUrl_en || "",
        imageNames_de: h.imageNames_de || [],
        imageNames_it: h.imageNames_it || [],
        imageNames_en: h.imageNames_en || [],
        videoUrls_de: h.videoUrls_de || [],
        videoUrls_it: h.videoUrls_it || [],
        videoUrls_en: h.videoUrls_en || []
      }))
    }, null, 2);
  };

  const getFullProjectJson = () => {
    return JSON.stringify({
      project_metadata: {
        lastUpdated,
        version,
        logbook
      },
      piste: tracks.map(t => JSON.parse(getSingleTrackJson(t)))
    }, null, 2);
  };

  const jsonOutput = exportMode === 'single' ? getSingleTrackJson(selectedTrack) : getFullProjectJson();

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const videoUrl = selectedTrack.videoId ? `https://www.youtube.com/embed/${selectedTrack.videoId}` : "";
  
  const getEmbedUrl = (segment: Segment | null) => {
    if (!videoUrl) return "";
    if (segment && segment.start_sec !== null) {
      return `${videoUrl}?start=${segment.start_sec}&autoplay=0&rel=0`;
    }
    if (selectedSegmentId && selectedSegmentId.startsWith("H")) {
      const hs = selectedTrack.hotspots.find(h => h.id === selectedSegmentId);
      if (hs) {
        return `${videoUrl}?start=${hs.trigger_sec}&autoplay=0&rel=0`;
      }
    }
    return `${videoUrl}?autoplay=0&rel=0`;
  };

  const formatTime = (seconds: number | null): string => {
    if (seconds === null) return "--:--";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-[#F5F8F8] to-[#E2E8E9] text-[#0D4D5E] font-sans antialiased selection:bg-[#AAD0D1] selection:text-[#0D4D5E]">
      {/* Institutional Top Bar */}
      <div className="bg-[#083845] border-b border-[#417483]/30 text-[11px] font-medium text-[#AAD0D1] py-2 px-4 shadow-sm relative z-50 font-sans">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center space-x-2">
            <span className="bg-[#AAD0D1] text-[#0D4D5E] font-extrabold px-1.5 py-0.5 rounded-sm text-[9px] uppercase tracking-wider font-display">Interreg Project</span>
            <span className="text-white/95">Interreg VI-A Italia – Austria 2021–2027: strategia-CLLD Dolomiti Live</span>
          </div>
          <div className="opacity-95 text-white/95">
            Progetto Medio n. <span className="font-semibold text-[#AAD0D1]">ITAT4902-MP-022</span> &ndash; &ldquo;E-DNS&rdquo;
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-[#417483]/35 bg-[#0D4D5E] sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <DolomitiLogo className="h-6 text-[#AAD0D1] hover:opacity-90 transition-opacity" />
            <div className="h-6 w-[1px] bg-[#417483]/35 hidden sm:block" />
            <div className="hidden sm:block">
              <span className="text-[13px] font-extrabold uppercase tracking-wider text-[#AAD0D1] block leading-none">E-DNS</span>
              <span className="text-[11px] text-[#AAD0D1]/85 font-sans block mt-0.5 leading-none">Segment Locator</span>
            </div>
            <div className="hidden md:block pl-2">
              <p className="text-xs text-[#AAD0D1]/90 font-medium font-sans">
                &bull; {getLocValue(selectedTrack, 'name', uiLang.toLowerCase() as any) || selectedTrack.name}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Interface Language Switcher */}
            <div className="flex items-center bg-[#083845] p-1 rounded-lg border border-[#417483]/30">
              <button 
                onClick={() => setUiLang('DE')}
                className={`px-2 py-1 rounded text-[10px] font-extrabold transition-all duration-200 ${
                  uiLang === 'DE' 
                    ? 'bg-[#AAD0D1] text-[#0D4D5E] shadow-sm' 
                    : 'text-[#AAD0D1]/65 hover:text-white'
                }`}
                title="Schnittstellensprache: Deutsch"
              >
                DE
              </button>
              <button 
                onClick={() => setUiLang('IT')}
                className={`px-2 py-1 rounded text-[10px] font-extrabold transition-all duration-200 ${
                  uiLang === 'IT' 
                    ? 'bg-[#AAD0D1] text-[#0D4D5E] shadow-sm' 
                    : 'text-[#AAD0D1]/65 hover:text-white'
                }`}
                title="Lingua Interfaccia: Italiano"
              >
                IT
              </button>
            </div>

            {/* Main Tabs */}
            <div className="flex items-center space-x-1 bg-[#083845] p-1 rounded-lg border border-[#417483]/30">
              <button 
                id="tab-interactive"
                onClick={() => setActiveTab('interactive')}
                className={`px-3 py-1.5 rounded-md text-xs font-display font-bold transition-all ${
                  activeTab === 'interactive' 
                    ? 'bg-[#AAD0D1] text-[#0D4D5E] shadow-sm' 
                    : 'text-[#AAD0D1]/65 hover:text-white'
                }`}
              >
                {getLoc("interactiveTab")}
              </button>
              <button 
                id="tab-import"
                onClick={() => setActiveTab('import')}
                className={`px-3 py-1.5 rounded-md text-xs font-display font-bold transition-all ${
                  activeTab === 'import' 
                    ? 'bg-[#AAD0D1] text-[#0D4D5E] shadow-sm' 
                    : 'text-[#AAD0D1]/65 hover:text-white'
                }`}
              >
                {getLoc("importTab")}
              </button>
              <button 
                id="tab-json"
                onClick={() => setActiveTab('json')}
                className={`px-3 py-1.5 rounded-md text-xs font-display font-bold transition-all ${
                  activeTab === 'json' 
                    ? 'bg-[#AAD0D1] text-[#0D4D5E] shadow-sm' 
                    : 'text-[#AAD0D1]/65 hover:text-white'
                }`}
              >
                {getLoc("jsonTab")}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">

        {/* 10-Track Tabbed Navigation Menu */}
        <div className="mb-8 font-sans">
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-xs font-bold text-[#0D4D5E] uppercase tracking-wider flex items-center gap-1.5 font-display">
              <Sliders className="w-4 h-4 text-[#0D4D5E]" />
              <span>{getLoc("selectTrack")} ({tracks.length})</span>
            </h3>
            <span className="text-[10px] text-[#417483] font-semibold font-sans">{getLoc("navMapped")}</span>
          </div>

          {/* Scrolling/wrapping grid of tracks */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {tracks.map((track) => {
              const isActive = selectedTrack.id === track.id;
              const isReady = !track.isPlaceholder;
              const trackName = getLocValue(track, 'name', uiLang.toLowerCase() as any) || track.name;
              const trackSubName = getLocValue(track, 'subName', uiLang.toLowerCase() as any) || track.subName;

              return (
                <button
                  key={track.id}
                  id={`track-tab-${track.id}`}
                  onClick={() => handleTrackChange(track)}
                  className={`p-2.5 rounded-xl border text-left transition-all relative overflow-hidden group flex flex-col justify-between h-full ${
                    isActive
                      ? 'bg-white border-[#0D4D5E] border-2 shadow-md shadow-[#0D4D5E]/10'
                      : isReady
                      ? 'bg-white/80 border-[#417483]/20 hover:border-[#417483]/50 hover:bg-white shadow-sm'
                      : 'bg-slate-200/40 border-slate-300/40 opacity-60 hover:opacity-100 hover:border-slate-300 text-slate-500'
                  }`}
                >
                  {/* Small top decorative bar */}
                  {isActive && (
                    <span className="absolute top-0 left-0 right-0 h-0.5 bg-[#0D4D5E]" />
                  )}

                  {/* Video Thumbnail Preview */}
                  {isReady && track.videoId && (
                    <div className={`relative w-full h-16 rounded-lg overflow-hidden mb-2.5 bg-[#061e24] border ${isActive ? 'border-[#0D4D5E]' : 'border-slate-200'}`}>
                      <img 
                        src={`https://img.youtube.com/vi/${track.videoId}/hqdefault.jpg`} 
                        alt={trackName} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-all duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <div className="absolute bottom-1 right-1 bg-black/80 text-[8px] font-mono font-bold px-1 py-0.2 rounded text-[#AAD0D1]">
                        {track.durationText}
                      </div>
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#0D4D5E]/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200">
                        <Play className="w-2.5 h-2.5 text-white fill-white ml-0.5" />
                      </div>
                    </div>
                  )}

                  <div>
                    <div className="flex items-start justify-between gap-1 mb-1.5">
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded font-mono ${
                        isActive 
                          ? 'bg-[#0D4D5E] text-white' 
                          : isReady 
                          ? 'bg-[#417483]/15 text-[#0D4D5E]' 
                          : 'bg-slate-200 text-slate-500'
                      }`}>
                        {isReady ? track.prefix : 'Lxx'}
                      </span>
                      {isReady ? (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse mt-1" title="Pronta" />
                      ) : (
                        <span className="text-[8px] font-bold text-amber-700 bg-amber-50 px-1 py-0.2 rounded border border-amber-200 uppercase">WAIT</span>
                      )}
                    </div>

                    <div className="font-sans">
                      <h4 className={`text-xs font-bold leading-tight truncate font-display ${
                        isActive ? 'text-[#0D4D5E]' : 'text-[#0D4D5E]/85 group-hover:text-[#0D4D5E]'
                      }`} title={trackName}>
                        {trackName}
                      </h4>
                      <p className={`text-[9px] truncate mt-0.5 ${isActive ? 'text-[#417483]' : 'text-[#417483]/70'}`} title={trackSubName}>{trackSubName}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Firebase Cloud DB & LocalStorage Sync Banner */}
        <div className="bg-[#083845] rounded-2xl border border-[#417483]/30 p-4 mb-8 shadow-md flex flex-col md:flex-row items-center justify-between gap-4 font-sans">
          <div className="flex items-center space-x-3 text-[#AAD0D1]">
            <div className="w-10 h-10 rounded-xl bg-[#0D4D5E] border border-[#417483]/30 flex items-center justify-center shrink-0 text-[#AAD0D1]">
              <Cloud className="w-5 h-5 text-[#AAD0D1]" />
            </div>
            <div>
              <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-white font-display">
                  {uiLang === 'DE' ? 'Firebase Cloud Database & LocalStorage Aktiv' : 'Database Firebase Cloud & LocalStorage Attivi'}
                </span>
                
                {firebaseStatus === 'synced' && (
                  <span className="bg-emerald-500/20 text-emerald-300 text-[9px] font-mono px-2 py-0.5 rounded-full border border-emerald-500/30 font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Firebase Live Sync
                  </span>
                )}
                {firebaseStatus === 'saving' && (
                  <span className="bg-amber-500/20 text-amber-300 text-[9px] font-mono px-2 py-0.5 rounded-full border border-amber-500/30 font-bold flex items-center gap-1">
                    <RefreshCw className="w-2.5 h-2.5 animate-spin text-amber-300" />
                    Speichern...
                  </span>
                )}
                {firebaseStatus === 'connecting' && (
                  <span className="bg-blue-500/20 text-blue-300 text-[9px] font-mono px-2 py-0.5 rounded-full border border-blue-500/30 font-bold flex items-center gap-1">
                    Connecting...
                  </span>
                )}
                {firebaseStatus === 'error' && (
                  <span className="bg-rose-500/20 text-rose-300 text-[9px] font-mono px-2 py-0.5 rounded-full border border-rose-500/30 font-bold flex items-center gap-1">
                    <CloudOff className="w-2.5 h-2.5 text-rose-300" />
                    LocalStorage Backup
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#AAD0D1]/80 mt-0.5">
                {uiLang === 'DE' 
                  ? 'Alle Änderungen an Zeiten, Texten, 360° Hotspots und Medien werden in Echtzeit in der Firebase Firestore Cloud-Datenbank und im LocalStorage gespeichert.'
                  : 'Tutte le modifiche a orari, testi, hotspot 360° e foto/video vengono salvate in tempo reale nel database cloud Firebase Firestore e nel LocalStorage.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 w-full md:w-auto">
            <button
              onClick={handleCopyForAiSync}
              className="flex-1 md:flex-none bg-[#AAD0D1] hover:bg-white text-[#0D4D5E] font-bold text-xs px-3.5 py-2 rounded-xl border border-white/20 transition-all flex items-center justify-center gap-1.5 shadow-sm"
              title="Copia i dati modificati con la parola chiave per l'AI"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#0D4D5E]" />
              <span>{copied ? (uiLang === 'DE' ? 'Kopiert!' : 'Copiato!') : (uiLang === 'DE' ? 'Code per AI synchronisieren' : 'Sincronizza Codice per AI')}</span>
            </button>

            <button
              onClick={handleResetLocalStorage}
              className="bg-red-950/40 hover:bg-red-900/60 text-red-300 font-medium text-xs px-3 py-2 rounded-xl border border-red-800/40 transition-all flex items-center justify-center gap-1"
              title="Ripristina dati originali"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{uiLang === 'DE' ? 'Zurücksetzen' : 'Reset'}</span>
            </button>
          </div>
        </div>
        
        {/* Intro Banner */}
        <div className="bg-white rounded-2xl border border-[#417483]/20 shadow-md shadow-[#0D4D5E]/5 p-6 sm:p-8 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          {/* Decorative left brand bar */}
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#0D4D5E] to-[#417483]" />
          
          <div className="max-w-2xl pl-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#0D4D5E] bg-[#AAD0D1]/30 px-3 py-1 rounded-full border border-[#417483]/20 font-display">
              360 Video
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0D4D5E] mt-3 font-display">
              {getLocValue(selectedTrack, 'name', uiLang.toLowerCase() as any) || selectedTrack.name}
            </h2>
            <p className="text-[#0D4D5E]/80 text-sm mt-2 leading-relaxed font-sans">
              {getLocValue(selectedTrack, 'description', uiLang.toLowerCase() as any) || selectedTrack.description}
            </p>

            {selectedTrack.gpxUrls && selectedTrack.gpxUrls.length > 0 && (
              <div className="mt-4 pt-4 border-t border-[#417483]/15 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#417483] block flex items-center gap-1.5">
                  <Map className="w-3.5 h-3.5 text-[#0D4D5E]" />
                  <span>{uiLang === 'DE' ? 'GPX-Tracks und Karten:' : 'Tracciati GPX e Mappe:'}</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedTrack.gpxUrls.map((url, idx) => (
                    <a
                      key={idx}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#0D4D5E]/5 hover:bg-[#0D4D5E]/10 border border-[#0D4D5E]/15 rounded-full px-3 py-1 text-xs font-bold text-[#0D4D5E] transition-all"
                    >
                      <Download className="w-3 h-3 text-[#0D4D5E]" />
                      <span>{uiLang === 'DE' ? `GPX Track ${idx + 1}` : `Tracciato GPX ${idx + 1}`}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto font-sans pl-2 md:pl-0">
            {selectedTrack.videoId && (
              <a 
                href={`https://youtu.be/${selectedTrack.videoId}`}
                target="_blank" 
                referrerPolicy="no-referrer"
                className="flex items-center justify-center space-x-2 bg-white hover:bg-[#F5F8F8] border border-[#417483]/30 text-[#0D4D5E] text-xs font-bold px-4 py-3 rounded-xl transition-all"
              >
                <span>View on YouTube</span>
                <ExternalLink className="w-4 h-4 text-[#417483]" />
              </a>
            )}
            <button 
              onClick={handleCopy}
              disabled={selectedTrack.isPlaceholder}
              className={`flex items-center justify-center space-x-2 text-xs font-bold px-5 py-3 rounded-xl transition-all ${
                selectedTrack.isPlaceholder
                  ? 'bg-slate-200 border border-slate-300 text-slate-400 cursor-not-allowed'
                  : 'bg-[#0D4D5E] hover:bg-[#0D4D5E]/90 text-white border border-[#417483]/20 shadow-md shadow-[#0D4D5E]/15 cursor-pointer'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>{getLoc("copiedText")}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>{getLoc("copyJson")}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {activeTab === 'import' ? (
          /* JSON Import View */
          <div className="bg-white rounded-2xl border border-[#417483]/20 p-6 sm:p-8 animate-fadeIn max-w-4xl mx-auto shadow-md shadow-[#0D4D5E]/5">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#417483]/15 pb-4 mb-6">
              <div>
                <h3 className="font-display font-bold text-xl text-[#0D4D5E] flex items-center gap-2">
                  <Upload className="w-5 h-5 text-[#417483]" />
                  <span>Importazione / Caricamento Dati JSON</span>
                </h3>
                <p className="text-xs text-[#417483] mt-1">Sincronizza le modifiche del tracciato o l'intera rete di piste caricando un file JSON aggiornato.</p>
              </div>
              
              <label className="mt-4 md:mt-0 flex items-center justify-center space-x-2 bg-[#0D4D5E] hover:bg-[#0D4D5E]/90 text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer transition-all shadow-md">
                <FileText className="w-4 h-4" />
                <span>Seleziona File JSON</span>
                <input 
                  type="file" 
                  accept=".json" 
                  onChange={handleFileUpload} 
                  className="hidden" 
                />
              </label>
            </div>

            {importSuccess && (
              <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl flex items-start gap-2.5 text-xs animate-fadeIn font-sans">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold block mb-0.5 font-display">Operazione completata con successo!</strong>
                  <span>{importSuccess}</span>
                </div>
              </div>
            )}

            {importError && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-900 rounded-xl flex items-start gap-2.5 text-xs animate-fadeIn font-sans">
                <AlertCircle className="w-4.5 h-4.5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold block mb-0.5 font-display">Errore d'importazione:</strong>
                  <span>{importError}</span>
                </div>
              </div>
            )}

            <div className="space-y-4 font-sans">
              <div>
                <label className="block text-xs font-bold text-[#0D4D5E] mb-2 uppercase tracking-wider font-display">Incolla qui il codice JSON o trascinalo sopra:</label>
                <textarea
                  rows={10}
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  className="w-full bg-[#FAFBFB] border border-[#417483]/30 rounded-xl p-4 text-xs text-[#0D4D5E] font-mono focus:border-[#0D4D5E] focus:outline-none focus:ring-1 focus:ring-[#0D4D5E] leading-relaxed transition-all resize-y"
                  placeholder='Incolla qui il JSON della pista singola (es. {"pista_id": "val-casies", ...}) oppure l&apos;intero array di piste.'
                />
              </div>

              <div className="flex gap-3 justify-end font-sans">
                <button
                  onClick={() => {
                    setImportText("");
                    setImportError(null);
                    setImportSuccess(null);
                  }}
                  className="bg-slate-200 hover:bg-slate-300 text-[#0D4D5E] text-xs font-bold px-5 py-2.5 rounded-xl transition-all"
                >
                  Svuota
                </button>
                <button
                  onClick={() => handleJsonImport(importText)}
                  className="bg-[#0D4D5E] hover:bg-[#0D4D5E]/90 text-white text-xs font-bold px-6 py-2.5 rounded-xl transition-all border border-[#417483]/20 shadow-md shadow-[#0d4d5e]/15"
                >
                  Applica Modifiche JSON
                </button>
              </div>
            </div>

            <div className="mt-8 p-4.5 bg-[#FAFBFB] rounded-xl border border-[#417483]/20 space-y-2.5 text-xs font-sans text-[#0D4D5E]">
              <h4 className="font-display font-bold text-[#0D4D5E] flex items-center gap-1.5">
                <Info className="w-4 h-4 text-[#417483]" />
                <span>Come usare questa funzionalità per condividere:</span>
              </h4>
              <ul className="space-y-1.5 text-[#0D4D5E]/85 list-disc list-inside pl-1">
                <li>Effettua le tue modifiche interattive nei segmenti, note o hotspot.</li>
                <li>Vai sul tab <strong className="text-[#0D4D5E] font-bold">"Esporta JSON"</strong> o clicca su <strong className="text-[#0D4D5E] font-bold">"Copia SOLO JSON"</strong> per copiare o salvare i dati aggiornati.</li>
                <li>Condividi il testo o file JSON con la ditta o i colleghi.</li>
                <li>Loro potranno incollare lo stesso JSON qui per visualizzare all'istante l'analisi completa con le modifiche reali in tempo reale!</li>
              </ul>
            </div>
          </div>
        ) : selectedTrack.isPlaceholder ? (
          /* Placeholder View for non-configured tracks */
          <div className="bg-white rounded-2xl border border-[#417483]/20 p-8 text-center max-w-3xl mx-auto shadow-md shadow-[#0D4D5E]/5 relative overflow-hidden">
            <div className="w-16 h-16 rounded-2xl bg-[#FAFBFB] border border-[#417483]/15 flex items-center justify-center mx-auto mb-6 shadow-md">
              <Sparkles className="w-8 h-8 text-[#0D4D5E] animate-pulse" />
            </div>

            <h3 className="text-xl font-bold text-[#0D4D5E] mb-3">Pista in attesa di dati</h3>
            <p className="text-[#0D4D5E]/80 text-sm max-w-lg mx-auto leading-relaxed mb-8">
              Ho preparato l'architettura a schede per ospitare tutte le 10 piste del Dolomiti NordicSki. 
              Invia pure l'ID del video di YouTube e l'elenco dei segmenti con relativi timestamp per questa pista (o per le prossime 8)! 
              Li mapperò all'istante nei filati corretti per te.
            </p>

            <div className="bg-[#FAFBFB] rounded-xl border border-[#417483]/15 p-5 text-left max-w-md mx-auto space-y-4">
              <h4 className="text-xs font-bold text-[#0D4D5E] uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#417483]" />
                <span>Struttura del Filo Narrativo</span>
              </h4>
              <ul className="space-y-2.5 text-xs text-[#0D4D5E]/90">
                <li className="flex items-start gap-2">
                  <span className="text-[#0D4D5E] font-mono font-bold">Lxx-01:</span>
                  <span>Comunità / Rete locale (es. centri abitati, masi, chiesette)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0D4D5E] font-mono font-bold">Lxx-02:</span>
                  <span>Sport accessibile (es. piste ampie, pendenze dolci, sciatori reali)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0D4D5E] font-mono font-bold">Lxx-03:</span>
                  <span>Tecnologia percorso / Riprese aeree (oppure indicazione POV continuo)</span>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          activeTab === 'interactive' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
              
              {/* Left Column: Player, Hotspot trigger and Track info */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* YouTube Player Wrapper */}
                <div className="bg-white rounded-2xl border border-[#417483]/20 p-4 shadow-md shadow-[#0D4D5E]/5 overflow-hidden">
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src={getEmbedUrl(selectedSegment)}
                      title={selectedTrack.videoTitle}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                  
                  {/* Player Status bar */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-[#0D4D5E]">
                    <div className="flex items-center space-x-2 text-[#417483]">
                      <Video className="w-4 h-4 text-[#417483]" />
                      <span className="font-mono font-bold">Video ID: {selectedTrack.videoId || (uiLang === 'DE' ? 'Nicht konfiguriert' : 'Non configurato')}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span>{getLoc("durataTotale")}: <strong className="text-[#0D4D5E]">{selectedTrack.durationText}</strong></span>
                      <span>{getLoc("velocita")}: <strong className="text-[#0D4D5E]">{getLoc("accelerato6x")}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Interactive Video Content & Segment Timeline Bar */}
                <VideoTimelineBar
                  track={selectedTrack}
                  selectedSegmentId={selectedSegmentId}
                  onSelectSegment={(id) => setSelectedSegmentId(id)}
                  onSelectHotspot={(id) => setSelectedSegmentId(id)}
                  uiLang={uiLang}
                />

                {/* Interactive GPX Tracks & Dual Map Viewer (OpenStreetMap + Official 2D) */}
                <GpxMapViewer
                  gpxUrls={selectedTrack.gpxUrls || []}
                  trackName={selectedTrack.name}
                  trackId={selectedTrack.id}
                  uiLang={uiLang}
                  segments={selectedTrack.segments}
                  hotspots={selectedTrack.hotspots}
                  onUpdateGpxUrls={updateTrackGpxUrls}
                  onSelectSegment={(id) => setSelectedSegmentId(id)}
                  onSelectHotspot={(id) => setSelectedSegmentId(id)}
                />

                {/* Info & Garanzia Apertura / Dettagli Paesaggio */}
                <div className="bg-white rounded-2xl border border-[#417483]/20 p-5 space-y-4 shadow-md shadow-[#0D4D5E]/5">
                  <div className="flex items-center space-x-2 text-[#0D4D5E] border-b border-[#417483]/15 pb-3">
                    <Sparkles className="w-4 h-4 text-[#417483]" />
                    <h3 className="font-bold text-xs uppercase tracking-wider">{getLoc("garanziaQualitaTitle")}</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-[#FAFBFB] p-3.5 rounded-xl border border-[#417483]/15">
                      <span className="text-[10px] font-bold text-[#0D4D5E] uppercase tracking-widest block mb-1">❄️ {getLoc("garanziaApertura")}</span>
                      <p className="text-xs text-[#0D4D5E]/90 leading-relaxed font-semibold">
                        {getLocValue(selectedTrack, 'openingGuarantee', uiLang.toLowerCase() as any) || selectedTrack.openingGuarantee}
                      </p>
                    </div>
                    <div className="bg-[#FAFBFB] p-3.5 rounded-xl border border-[#417483]/15">
                      <span className="text-[10px] font-bold text-[#0D4D5E] uppercase tracking-widest block mb-1">🏔️ {getLoc("scenarioPaesaggio")}</span>
                      <p className="text-xs text-[#0D4D5E]/90 leading-relaxed">
                        {getLocValue(selectedTrack, 'scenicDetails', uiLang.toLowerCase() as any) || selectedTrack.scenicDetails || (uiLang === 'DE' ? "Unberührtes Alpental mit atemberaubenden Panoramen und eindrucksvollen Strecken von Dolomiti NordicSki." : "Vallata alpina incontaminata con panorami mozzafiato e tracciati immersivi Dolomiti NordicSki.")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick 360° Hotspots interactive triggers on this Track */}
                <div className="bg-white rounded-2xl border border-[#417483]/20 p-5 shadow-md shadow-[#0D4D5E]/5">
                  <div className="flex items-center justify-between border-b border-[#417483]/15 pb-3 mb-3">
                    <div className="flex items-center space-x-2 text-[#0D4D5E]">
                      <MapPin className="w-4 h-4 text-[#417483]" />
                      <h3 className="font-bold text-xs uppercase tracking-wider">{getLoc("foto360VirtualTour")} ({selectedTrack.hotspots.length})</h3>
                    </div>
                    <span className="text-[10px] text-[#417483] font-semibold">{getLoc("cliccaSaltare")}</span>
                  </div>
                  
                  {selectedTrack.hotspots.length === 0 ? (
                    <p className="text-xs text-slate-400 italic p-2">{getLoc("nessunHotspotConfigurato")}</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedTrack.hotspots.map((h) => (
                        <div 
                          key={h.id}
                          className="bg-[#FAFBFB] hover:bg-white p-3 rounded-xl border border-[#417483]/15 hover:border-[#417483]/40 flex flex-col justify-between transition-all group shadow-sm hover:shadow"
                        >
                          <div className="flex items-start justify-between gap-1">
                            <div>
                              <span className="text-[9px] font-bold text-[#0D4D5E] bg-[#AAD0D1]/30 px-1.5 py-0.5 rounded mr-1.5">{h.id}</span>
                              <span className="text-xs font-bold text-[#0D4D5E]">{h.name}</span>
                            </div>
                            <button
                              onClick={() => {
                                setSelectedSegmentId(h.id);
                              }}
                              className="text-[10px] font-mono text-[#0D4D5E] hover:bg-[#FAFBFB] bg-white px-2 py-0.5 rounded border border-[#417483]/25 flex items-center gap-1 shrink-0 shadow-sm transition-colors"
                              title={uiLang === 'DE' ? "Zu dieser Zeit im Video springen" : "Salta a questo tempo sul video"}
                            >
                              <Clock className="w-3 h-3 text-[#417483]" />
                              <span>{formatTime(h.trigger_sec)}</span>
                            </button>
                          </div>
                          
                          <div className="mt-3 flex items-center justify-between border-t border-[#417483]/15 pt-2 text-[10px]">
                            <span className="text-[#417483]/70 font-semibold">{getLoc("linkVirtualTour")}:</span>
                            <a 
                              href={h.panoee_url}
                              target="_blank"
                              referrerPolicy="no-referrer"
                              className="text-[#0D4D5E] hover:text-[#417483] flex items-center gap-1 font-bold"
                            >
                              <span>{getLoc("apriFoto360")}</span>
                              <ExternalLink className="w-2.5 h-2.5 text-[#417483]" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Quick Info & Active Segment Summary */}
                {selectedSegment && (
                  <div className="bg-white rounded-2xl border border-[#417483]/20 p-6 relative shadow-md shadow-[#0D4D5E]/5">
                    <div className="absolute top-4 right-4 text-emerald-800 flex items-center gap-1 bg-emerald-50 px-2.5 py-0.5 rounded text-[10px] border border-emerald-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>{getLoc("analisiConclusa")}</span>
                    </div>

                    <h3 className="text-xs font-bold text-[#417483] uppercase tracking-wider mb-3">{getLoc("dettaglioSegmento")}</h3>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-lg font-bold text-[#0D4D5E] flex items-center gap-2">
                          <span className="text-[#417483]">{selectedSegment.segment_id}</span>
                          <span>&mdash;</span>
                          <span>{selectedSegment.label}</span>
                        </h4>
                        <p className="text-xs text-[#0D4D5E] font-bold mt-1 bg-[#AAD0D1]/20 px-2 py-0.5 rounded border border-[#417483]/15 inline-block">
                          {getLoc("filoNarrativo")}: {selectedSegment.tag}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-[#417483] block font-bold">Tempo 6x</span>
                        <span className="text-sm font-mono font-bold text-[#0D4D5E] bg-[#FAFBFB] px-2.5 py-1 rounded border border-[#417483]/25 inline-block mt-1 shadow-sm">
                          {selectedSegment.start_sec !== null 
                            ? `${formatTime(selectedSegment.start_sec)} - ${formatTime(selectedSegment.end_sec)}` 
                            : "NON VISIBILE"}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-[#417483]/15">
                      <div className="bg-[#FAFBFB] p-4 rounded-xl border border-[#417483]/15">
                        <span className="text-[11px] font-bold text-[#417483] uppercase tracking-wider block mb-1">{getLoc("descrizioneVisiva")}</span>
                        <p className="text-xs text-[#0D4D5E]/90 leading-relaxed whitespace-pre-wrap">{selectedSegment.highlight_descrizione_visiva}</p>
                      </div>
                      <div className="bg-[#FAFBFB] p-4 rounded-xl border border-[#417483]/15">
                        <span className="text-[11px] font-bold text-[#417483] uppercase tracking-wider block mb-1">{getLoc("percheTenerlo")}</span>
                        <p className="text-xs text-[#0D4D5E]/90 leading-relaxed whitespace-pre-wrap">{selectedSegment.perche_tenerlo}</p>
                      </div>
                    </div>

                    {/* Interactive 3-Minutes Raw Video Constraint Validator */}
                    {selectedSegment.start_sec !== null && selectedSegment.end_sec !== null && (
                      <div className={`mt-5 p-4 rounded-xl border space-y-2 ${
                        selectedSegment.duration_sec > 30 
                          ? 'bg-amber-50 border-amber-200 text-amber-900' 
                          : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      }`}>
                        <div className="flex items-center gap-2">
                          <AlertTriangle className={`w-4 h-4 shrink-0 ${selectedSegment.duration_sec > 30 ? 'text-amber-600' : 'text-emerald-600'}`} />
                          <span className="font-bold text-xs uppercase tracking-wider">
                            {selectedSegment.duration_sec > 30 
                              ? getLoc("attesaLimiteAttenzione")
                              : getLoc("attesaLimiteConforme")}
                          </span>
                        </div>
                        <div className="text-xs opacity-90 space-y-1.5">
                          <p>
                            {uiLang === 'DE' ? (
                              <span>Das Unternehmen verlangt, dass die 360-Clips maximal <strong>3 reale Minuten (180 Sekunden effektives Skifahren)</strong> dauern.</span>
                            ) : (
                              <span>La ditta richiede che le clip 360 durino al massimo <strong>3 minuti reali (180 secondi di sciata effettiva)</strong>.</span>
                            )}
                          </p>
                          <div className="grid grid-cols-2 gap-2 bg-[#FAFBFB] p-2.5 rounded-lg border border-[#417483]/20 font-mono text-[11px] mt-1 text-[#0D4D5E]">
                            <div>
                              <span className="text-[#417483] text-[9px] uppercase block font-semibold">{getLoc("durataYouTube")}</span>
                              <strong className="text-[#0D4D5E] text-xs">{selectedSegment.duration_sec} {uiLang === 'DE' ? 'Sekunden' : 'secondi'}</strong>
                            </div>
                            <div>
                              <span className="text-[#417483] text-[9px] uppercase block font-semibold">{getLoc("tempoRealeEquivalente")}</span>
                              <strong className={`${selectedSegment.duration_sec > 30 ? 'text-amber-700 font-bold' : 'text-emerald-700 font-bold'} text-xs`}>
                                {Math.floor((selectedSegment.duration_sec * 6) / 60)} {getLoc("minutiRealiEsecuzione")} {(selectedSegment.duration_sec * 6) % 60} sec
                              </strong>
                            </div>
                          </div>
                          <p className="text-[11px] italic text-[#417483] pt-1 leading-normal">
                            {selectedSegment.duration_sec > 30 
                              ? (uiLang === 'DE' 
                                  ? "⚠️ Da das Segment auf YouTube länger als 30s dauert, überschreitet der entsprechende reale Clip 3 Minuten (gleich " + (selectedSegment.duration_sec * 6) + "s). Wir empfehlen, das Fenster auf maximal 30 Sekunden auf YouTube zu reduzieren."
                                  : "⚠️ Poiché il segmento dura più di 30s su YouTube, la clip reale corrispondente supera i 3 minuti (pari a " + (selectedSegment.duration_sec * 6) + "s). Consigliamo di ridurre la finestra a massimo 30 secondi su YouTube.")
                              : getLoc("avvisoConformeLimiti")}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Deep-Dive Multilingual Info & Media Panel */}
                    {(getLocValue(selectedSegment, 'detailedInfo', uiLang.toLowerCase() as any) || 
                      getLocValue(selectedSegment, 'imageName', uiLang.toLowerCase() as any) || 
                      getLocValueArray(selectedSegment, 'imageNames', uiLang.toLowerCase() as any).length > 0 || 
                      getLocValue(selectedSegment, 'videoUrl', uiLang.toLowerCase() as any) || 
                      getLocValueArray(selectedSegment, 'videoUrls', uiLang.toLowerCase() as any).length > 0) && (
                      <div className="mt-5 border-t border-[#417483]/15 pt-5 space-y-4">
                        <span className="text-[11px] font-bold text-[#0D4D5E] uppercase tracking-wider block">
                          {getLoc("infoMediaApprofondimento")} ({uiLang})
                        </span>
                        
                        {/* Text description */}
                        {getLocValue(selectedSegment, 'detailedInfo', uiLang.toLowerCase() as any) && (
                          <div className="bg-[#FAFBFB] p-4 rounded-xl border border-[#417483]/15">
                            <p className="text-xs text-[#0D4D5E]/95 leading-relaxed whitespace-pre-wrap font-sans">
                              {getLocValue(selectedSegment, 'detailedInfo', uiLang.toLowerCase() as any)}
                            </p>
                          </div>
                        )}

                        {/* Images list */}
                        {(() => {
                          const mainImg = getLocValue(selectedSegment, 'imageName', uiLang.toLowerCase() as any);
                          const extraImgs = getLocValueArray(selectedSegment, 'imageNames', uiLang.toLowerCase() as any);
                          const allImgs = Array.from(new Set([mainImg, ...extraImgs].filter(Boolean)));
                          if (allImgs.length === 0) return null;
                          return (
                            <div className="space-y-1.5">
                              <span className="text-[10px] text-[#417483] uppercase font-bold font-mono tracking-wider block">{getLoc("fotoCollegate")}</span>
                              <div className="flex flex-wrap gap-2">
                                {allImgs.map((imgName, i) => (
                                  <div key={i} className="flex items-center gap-1.5 bg-[#AAD0D1]/20 text-[#0D4D5E] px-2.5 py-1 rounded-lg border border-[#417483]/20 text-xs font-mono">
                                    <Image className="w-3.5 h-3.5 text-[#417483]" />
                                    <span>{imgName}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })()}

                        {/* Videos list */}
                        {(() => {
                          const mainVid = getLocValue(selectedSegment, 'videoUrl', uiLang.toLowerCase() as any);
                          const extraVids = getLocValueArray(selectedSegment, 'videoUrls', uiLang.toLowerCase() as any);
                          const allVids = Array.from(new Set([mainVid, ...extraVids].filter(Boolean)));
                          if (allVids.length === 0) return null;
                          return (
                            <div className="space-y-1.5">
                              <span className="text-[10px] text-[#417483] uppercase font-bold font-mono tracking-wider block">{getLoc("videoLink")}</span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {allVids.map((vidUrl, i) => (
                                  <a 
                                    key={i} 
                                    href={vidUrl} 
                                    target="_blank" 
                                    referrerPolicy="no-referrer"
                                    className="flex items-center justify-between gap-2 bg-[#FAFBFB] text-[#0D4D5E] hover:bg-white p-2 rounded-xl border border-[#417483]/15 text-xs font-sans transition-all group shadow-sm hover:shadow"
                                  >
                                    <span className="flex items-center gap-2 truncate">
                                      <Video className="w-4 h-4 shrink-0 text-[#417483]" />
                                      <span className="truncate underline font-mono text-[11px]">{vidUrl}</span>
                                    </span>
                                    <ExternalLink className="w-3.5 h-3.5 text-[#417483] group-hover:text-[#0D4D5E] shrink-0" />
                                  </a>
                                ))}
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#417483]/15 text-xs">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5 text-[#417483]" />
                        <span className="text-[#417483]">{getLoc("durataClipYouTube")}</span>
                        <span className="font-bold text-[#0D4D5E]">{selectedSegment.duration_sec} {uiLang === 'DE' ? 'Sekunden' : 'secondi'}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <span className="text-[#417483]">{getLoc("confidenza")}</span>
                        <span className="flex items-center space-x-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span 
                              key={i} 
                              className={`w-2 h-2 rounded-full ${
                                i < selectedSegment.confidenza_1_5 
                                  ? 'bg-[#0D4D5E] shadow-sm shadow-[#0D4D5E]/30' 
                                  : 'bg-slate-200'
                              }`} 
                            />
                          ))}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {selectedSegmentId && selectedSegmentId.startsWith("H") && (() => {
                  const hs = selectedTrack.hotspots.find(h => h.id === selectedSegmentId);
                  if (!hs) return null;
                  return (
                    <div className="bg-white rounded-2xl border border-[#417483]/20 p-6 relative animate-fadeIn shadow-md shadow-[#0D4D5E]/5">
                      <div className="absolute top-4 right-4 text-[#0D4D5E] flex items-center gap-1 bg-[#AAD0D1]/25 px-2.5 py-0.5 rounded text-[10px] border border-[#417483]/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0D4D5E] animate-pulse" />
                        <span>Hotspot 360° Attivo</span>
                      </div>

                      <h3 className="text-xs font-bold text-[#417483] uppercase tracking-wider mb-3">Dettaglio Hotspot</h3>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h4 className="text-lg font-bold text-[#0D4D5E] flex items-center gap-2">
                            <span className="text-[#417483]">{hs.id}</span>
                            <span>&mdash;</span>
                            <span>{hs.name}</span>
                          </h4>
                        </div>
                        <div className="text-right">
                          <span className="text-xs text-[#417483] block font-bold">Tempo 6x</span>
                          <span className="text-sm font-mono font-bold text-[#0D4D5E] bg-[#FAFBFB] px-2.5 py-1 rounded border border-[#417483]/25 inline-block mt-1 shadow-sm">
                            {formatTime(hs.trigger_sec)}
                          </span>
                        </div>
                      </div>

                      <div className="mt-6 pt-6 border-t border-[#417483]/15 space-y-4">
                        <div className="bg-[#FAFBFB] p-4 rounded-xl border border-[#417483]/15">
                          <span className="text-[11px] font-bold text-[#417483] uppercase tracking-wider block mb-1">Link Virtual Tour 360°</span>
                          <a 
                            href={hs.panoee_url}
                            target="_blank"
                            referrerPolicy="no-referrer"
                            className="text-[#0D4D5E] hover:text-[#417483] flex items-center gap-1.5 font-bold text-xs"
                          >
                            <span>Visualizza in 360° su Panoee</span>
                            <ExternalLink className="w-3.5 h-3.5 text-[#417483]" />
                          </a>
                        </div>

                        {hs.infoText && (
                          <div className="bg-[#FAFBFB] p-4 rounded-xl border border-[#417483]/15">
                            <span className="text-[11px] font-bold text-[#0D4D5E] uppercase tracking-wider block mb-1.5 flex items-center gap-1">
                              <Info className="w-3.5 h-3.5 text-[#417483]" />
                              <span>Informazione Climatica & Tecnica DNS</span>
                            </span>
                            <p className="text-xs text-[#0D4D5E]/90 leading-relaxed whitespace-pre-wrap">{hs.infoText}</p>
                          </div>
                        )}

                        {/* Deep-Dive Multilingual Hotspot Info & Media Panel */}
                        {(getLocValue(hs, 'detailedInfo', uiLang.toLowerCase() as any) || 
                          getLocValue(hs, 'imageName', uiLang.toLowerCase() as any) || 
                          getLocValueArray(hs, 'imageNames', uiLang.toLowerCase() as any).length > 0 || 
                          getLocValue(hs, 'videoUrl', uiLang.toLowerCase() as any) || 
                          getLocValueArray(hs, 'videoUrls', uiLang.toLowerCase() as any).length > 0) && (
                          <div className="bg-[#FAFBFB] p-4 rounded-xl border border-[#417483]/15 space-y-4">
                            <span className="text-[11px] font-bold text-[#0D4D5E] uppercase tracking-wider block">
                              {getLoc("dettagliApprofondimenti")} ({uiLang})
                            </span>
                            
                            {/* Text description */}
                            {getLocValue(hs, 'detailedInfo', uiLang.toLowerCase() as any) && (
                              <p className="text-xs text-[#0D4D5E]/90 leading-relaxed whitespace-pre-wrap">
                                {getLocValue(hs, 'detailedInfo', uiLang.toLowerCase() as any)}
                              </p>
                            )}

                            {/* Images list */}
                            {(() => {
                              const mainImg = getLocValue(hs, 'imageName', uiLang.toLowerCase() as any);
                              const extraImgs = getLocValueArray(hs, 'imageNames', uiLang.toLowerCase() as any);
                              const allImgs = Array.from(new Set([mainImg, ...extraImgs].filter(Boolean)));
                              if (allImgs.length === 0) return null;
                              return (
                                <div className="space-y-1.5 pt-1">
                                  <span className="text-[10px] text-[#417483] uppercase font-bold font-mono tracking-wider block">{getLoc("fotoCollegate")}</span>
                                  <div className="flex flex-wrap gap-2">
                                    {allImgs.map((imgName, i) => (
                                      <div key={i} className="flex items-center gap-1.5 bg-[#AAD0D1]/20 text-[#0D4D5E] px-2.5 py-1 rounded-lg border border-[#417483]/20 text-xs font-mono">
                                        <Image className="w-3.5 h-3.5 text-[#417483]" />
                                        <span>{imgName}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              );
                            })()}

                            {/* Videos list */}
                            {(() => {
                              const mainVid = getLocValue(hs, 'videoUrl', uiLang.toLowerCase() as any);
                              const extraVids = getLocValueArray(hs, 'videoUrls', uiLang.toLowerCase() as any);
                              const allVids = Array.from(new Set([mainVid, ...extraVids].filter(Boolean)));
                              if (allVids.length === 0) return null;
                              return (
                                <div className="space-y-1.5 pt-1">
                                  <span className="text-[10px] text-[#417483] uppercase font-bold font-mono tracking-wider block">{getLoc("videoLink")}</span>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {allVids.map((vidUrl, i) => (
                                      <a 
                                        key={i} 
                                        href={vidUrl} 
                                        target="_blank" 
                                        referrerPolicy="no-referrer"
                                        className="flex items-center justify-between gap-2 bg-white text-[#0D4D5E] hover:bg-[#FAFBFB] p-2 rounded-xl border border-[#417483]/15 text-xs font-sans transition-all group shadow-sm hover:shadow"
                                      >
                                        <span className="flex items-center gap-2 truncate">
                                          <Video className="w-4 h-4 shrink-0 text-[#417483]" />
                                          <span className="truncate underline font-mono text-[11px]">{vidUrl}</span>
                                        </span>
                                        <ExternalLink className="w-3.5 h-3.5 text-[#417483] group-hover:text-[#0D4D5E] shrink-0" />
                                      </a>
                                    ))}
                                  </div>
                                </div>
                              );
                            })()}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })()}

              </div>

              {/* Right Column: Localized Segment List, Editor, Hotspots and Notes tabs */}
              <div className="lg:col-span-5 space-y-6">
                
                <div className="bg-white rounded-2xl border border-[#417483]/20 p-5 shadow-md shadow-[#0D4D5E]/5">
                  
                  {/* Tabbed Menu inside the Right Column */}
                  <div className="flex items-center justify-between border-b border-[#417483]/15 pb-3 mb-4 text-xs font-semibold overflow-x-auto gap-2">
                    <button 
                      onClick={() => setRightColumnTab('segments')}
                      className={`pb-2 px-1 border-b-2 transition-all whitespace-nowrap ${rightColumnTab === 'segments' ? 'border-[#0D4D5E] text-[#0D4D5E] font-bold' : 'border-transparent text-[#417483]/70 hover:text-[#0D4D5E]'}`}
                    >
                      {getLoc("segments")} ({selectedTrack.segments.length})
                    </button>
                    <button 
                      onClick={() => setRightColumnTab('edit-segment')}
                      className={`pb-2 px-1 border-b-2 transition-all whitespace-nowrap ${rightColumnTab === 'edit-segment' ? 'border-[#0D4D5E] text-[#0D4D5E] font-bold' : 'border-transparent text-[#417483]/70 hover:text-[#0D4D5E]'}`}
                    >
                      {getLoc("editSegment")}
                    </button>
                    <button 
                      onClick={() => setRightColumnTab('hotspots')}
                      className={`pb-2 px-1 border-b-2 transition-all whitespace-nowrap ${rightColumnTab === 'hotspots' ? 'border-[#0D4D5E] text-[#0D4D5E] font-bold' : 'border-transparent text-[#417483]/70 hover:text-[#0D4D5E]'}`}
                    >
                      {getLoc("hotspots")} ({selectedTrack.hotspots.length})
                    </button>
                    <button 
                      onClick={() => setRightColumnTab('notes')}
                      className={`pb-2 px-1 border-b-2 transition-all whitespace-nowrap ${rightColumnTab === 'notes' ? 'border-[#0D4D5E] text-[#0D4D5E] font-bold' : 'border-transparent text-[#417483]/70 hover:text-[#0D4D5E]'}`}
                    >
                      {getLoc("notesInfo")}
                    </button>
                  </div>

                  {/* TAB 1: SEGMENTS TIMELINE */}
                  {rightColumnTab === 'segments' && (
                    <div className="space-y-4 animate-fadeIn">
                      <div className="flex items-center justify-between text-xs text-[#417483] px-1 font-semibold">
                        <span>{getLoc("selectDetail")}</span>
                        <span>{getLoc("time6x")}</span>
                      </div>

                      {/* Create Segment Button */}
                      <div className="px-1">
                        <button
                          onClick={handleCreateSegment}
                          className="w-full flex items-center justify-center space-x-1.5 bg-[#0D4D5E] hover:bg-[#417483] text-white text-xs font-bold py-2.5 rounded-xl transition-all shadow-sm"
                        >
                          <Plus className="w-4 h-4 text-white" />
                          <span>{getLoc("newSegmentBtn")}</span>
                        </button>
                      </div>
                      
                      <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                        {selectedTrack.segments.map((seg, index) => {
                          const isSelected = selectedSegment && selectedSegment.segment_id === seg.segment_id;
                          const isAvailable = seg.start_sec !== null;
                          const isOver3mReal = seg.duration_sec > 30;
                          
                          const segLabel = getLocValue(seg, 'label', uiLang.toLowerCase() as any) || seg.label;
                          const segTag = getLocValue(seg, 'tag', uiLang.toLowerCase() as any) || seg.tag;

                          return (
                            <div 
                              key={seg.segment_id}
                              draggable="true"
                              onDragStart={(e) => {
                                e.dataTransfer.setData("text/plain", seg.segment_id);
                                e.currentTarget.classList.add("opacity-50");
                              }}
                              onDragEnd={(e) => {
                                e.currentTarget.classList.remove("opacity-50");
                              }}
                              onDragOver={(e) => {
                                e.preventDefault();
                                e.currentTarget.classList.add("border-dashed", "border-[#0D4D5E]");
                              }}
                              onDragLeave={(e) => {
                                e.currentTarget.classList.remove("border-dashed", "border-[#0D4D5E]");
                              }}
                              onDrop={(e) => {
                                e.preventDefault();
                                e.currentTarget.classList.remove("border-dashed", "border-[#0D4D5E]");
                                const draggedId = e.dataTransfer.getData("text/plain");
                                if (draggedId && draggedId !== seg.segment_id) {
                                  handleReorderSegments(draggedId, seg.segment_id);
                                }
                              }}
                              onClick={() => setSelectedSegmentId(seg.segment_id)}
                              className={`p-3 rounded-xl border transition-all duration-200 cursor-pointer relative group ${
                                isSelected 
                                  ? 'bg-[#0D4D5E]/5 border-[#417483]/40 shadow-sm' 
                                  : 'bg-[#FAFBFB] border-[#417483]/15 hover:border-[#417483]/30 hover:bg-white'
                              }`}
                            >
                              {/* Drag handle dots for visual hint */}
                              <div className="absolute left-1.5 top-1/2 -translate-y-1/2 flex flex-col space-y-0.5 opacity-0 group-hover:opacity-60 transition-opacity pointer-events-none text-slate-400 font-mono text-[10px] leading-none select-none">
                                <span>&bull;&bull;</span>
                                <span>&bull;&bull;</span>
                                <span>&bull;&bull;</span>
                              </div>

                              {/* Selector Indicator */}
                              {isSelected && (
                                <div className="absolute left-0 top-3 bottom-3 w-1 bg-[#0D4D5E] rounded-r-md" />
                              )}

                              <div className="flex items-start justify-between gap-3 pl-2.5">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2">
                                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                                      isSelected 
                                        ? 'bg-[#AAD0D1]/45 text-[#0D4D5E]' 
                                        : 'bg-slate-200/60 text-slate-600'
                                    }`}>
                                      {seg.segment_id}
                                    </span>
                                    <span className="text-[10px] text-[#417483] font-bold">{segTag}</span>
                                    {isOver3mReal && isAvailable && (
                                      <span className="text-[8px] font-bold text-amber-700 bg-amber-50 px-1 py-0.2 rounded border border-amber-200 uppercase">
                                        ⚠️ &gt;3m reali
                                      </span>
                                    )}
                                  </div>
                                  
                                  <h4 className="font-bold text-xs text-[#0D4D5E] mt-1.5 leading-tight">
                                    {segLabel}
                                  </h4>
                                </div>

                                <div className="text-right flex flex-col items-end shrink-0 space-y-1">
                                  {isAvailable ? (
                                    <span className="text-xs font-mono font-bold text-[#0D4D5E]">
                                      {formatTime(seg.start_sec)} - {formatTime(seg.end_sec)}
                                    </span>
                                  ) : (
                                    <span className="text-[9px] font-bold text-amber-600 flex items-center gap-1 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 font-sans">
                                      <span>{getLoc("nonPresente")}</span>
                                    </span>
                                  )}
                                  <div className="flex items-center space-x-2">
                                    <span className="text-[9px] text-[#417483] font-semibold">{seg.duration_sec}s youtube</span>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (confirm(`Sei sicuro di eliminare il segmento ${seg.segment_id}?`)) {
                                          handleDeleteSegment(seg.segment_id);
                                        }
                                      }}
                                      className="text-slate-400 hover:text-rose-600 p-0.5 rounded transition-colors opacity-0 group-hover:opacity-100"
                                      title={getLoc("deleteSegmentBtn")}
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              </div>

                              {isAvailable && (
                                <div className="mt-2 flex items-center justify-between text-[10px] text-[#417483] group-hover:text-[#0D4D5E] pt-2 border-t border-[#417483]/10 pl-2.5">
                                  <span className="flex items-center gap-1">
                                    <Eye className="w-3 h-3 text-[#417483]" />
                                    <span>{getLoc("viewSegment")}</span>
                                  </span>
                                  <ChevronRight className="w-3 h-3 transform group-hover:translate-x-0.5 transition-transform" />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* TAB 2: EDIT ACTIVE SEGMENT */}
                  {rightColumnTab === 'edit-segment' && (
                    <div className="space-y-4 animate-fadeIn">
                      {selectedSegment ? (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between bg-[#FAFBFB] p-3 rounded-xl border border-[#417483]/15 mb-2">
                            <div>
                              <span className="text-[10px] uppercase font-bold text-[#417483]">{getLoc("segmentoAttivo")}</span>
                              <span className="block text-sm font-bold text-[#0D4D5E]">{selectedSegment.segment_id}</span>
                            </div>
                            <span className="text-[9px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              <span>Salvataggio real-time</span>
                            </span>
                          </div>

                          {/* Content Language Switcher */}
                          <div className="bg-[#AAD0D1]/15 p-2.5 rounded-xl border border-[#417483]/20">
                            <span className="text-[9px] uppercase font-bold text-[#0D4D5E] block mb-1.5">{getLoc("contentLanguage")}</span>
                            <div className="flex gap-2">
                              {['de', 'it', 'en'].map((lang) => (
                                <button
                                  key={lang}
                                  onClick={() => setContentEditingLang(lang as any)}
                                  className={`flex-1 px-2.5 py-1.5 rounded text-xs font-bold uppercase transition-all ${
                                    contentEditingLang === lang
                                      ? 'bg-[#0D4D5E] text-white shadow-sm'
                                      : 'bg-[#FAFBFB] text-[#417483] hover:text-[#0D4D5E] border border-[#417483]/15'
                                  }`}
                                >
                                  {lang === 'de' ? 'DE' : lang === 'it' ? 'IT' : 'EN'}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Segment title / Label */}
                          <div>
                            <label className="block text-[10px] text-[#417483] font-bold uppercase tracking-wider mb-1">
                              Titolo / Etichetta ({contentEditingLang.toUpperCase()})
                            </label>
                            <input 
                              type="text"
                              value={getLocValue(selectedSegment, 'label', contentEditingLang) || ""}
                              onChange={(e) => {
                                const val = e.target.value;
                                updateSegment(selectedSegment.segment_id, { 
                                  [`label_${contentEditingLang}`]: val,
                                  label: contentEditingLang === 'it' ? val : (selectedSegment.label || val)
                                });
                              }}
                              className="w-full bg-white border border-[#417483]/25 rounded-lg px-3 py-2 text-xs text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none transition-all font-medium"
                              placeholder="Es. Ingresso Gailrunde"
                            />
                          </div>

                          {/* Timestamps */}
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[10px] text-[#417483] font-bold uppercase tracking-wider mb-1">Inizio (Secondi)</label>
                              <input 
                                type="number"
                                value={selectedSegment.start_sec !== null ? selectedSegment.start_sec : ""}
                                onChange={(e) => {
                                  const val = e.target.value === "" ? null : parseInt(e.target.value);
                                  updateSegment(selectedSegment.segment_id, { start_sec: val });
                                }}
                                className="w-full bg-white border border-[#417483]/25 rounded-lg px-3 py-2 text-xs text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none font-mono"
                                placeholder="Nessuno"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] text-[#417483] font-bold uppercase tracking-wider mb-1">Fine (Secondi)</label>
                              <input 
                                type="number"
                                value={selectedSegment.end_sec !== null ? selectedSegment.end_sec : ""}
                                onChange={(e) => {
                                  const val = e.target.value === "" ? null : parseInt(e.target.value);
                                  updateSegment(selectedSegment.segment_id, { end_sec: val });
                                }}
                                className="w-full bg-white border border-[#417483]/25 rounded-lg px-3 py-2 text-xs text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none font-mono"
                                placeholder="Nessuno"
                              />
                            </div>
                          </div>

                          {/* Description Visiva */}
                          <div>
                            <label className="block text-[10px] text-[#417483] font-bold uppercase tracking-wider mb-1">
                              Descrizione Visiva ({contentEditingLang.toUpperCase()})
                            </label>
                            <textarea 
                              rows={3}
                              value={getLocValue(selectedSegment, 'highlight_descrizione_visiva', contentEditingLang) || ""}
                              onChange={(e) => {
                                const val = e.target.value;
                                updateSegment(selectedSegment.segment_id, { 
                                  [`highlight_descrizione_visiva_${contentEditingLang}`]: val,
                                  highlight_descrizione_visiva: contentEditingLang === 'it' ? val : (selectedSegment.highlight_descrizione_visiva || val)
                                });
                              }}
                              className="w-full bg-white border border-[#417483]/25 rounded-lg px-3 py-2 text-xs text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none resize-none transition-all leading-relaxed"
                              placeholder="Inserisci la descrizione visiva del segmento..."
                            />
                          </div>

                          {/* Perche tenerlo */}
                          <div>
                            <label className="block text-[10px] text-[#417483] font-bold uppercase tracking-wider mb-1">
                              Perché tenerlo nel montaggio ({contentEditingLang.toUpperCase()})
                            </label>
                            <textarea 
                              rows={2.5}
                              value={getLocValue(selectedSegment, 'perche_tenerlo', contentEditingLang) || ""}
                              onChange={(e) => {
                                const val = e.target.value;
                                updateSegment(selectedSegment.segment_id, { 
                                  [`perche_tenerlo_${contentEditingLang}`]: val,
                                  perche_tenerlo: contentEditingLang === 'it' ? val : (selectedSegment.perche_tenerlo || val)
                                });
                              }}
                              className="w-full bg-white border border-[#417483]/25 rounded-lg px-3 py-2 text-xs text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none resize-none transition-all leading-relaxed"
                              placeholder="Spiega l'utilità del segmento..."
                            />
                          </div>

                          {/* New deep dive fields */}
                          <div className="border-t border-[#417483]/15 pt-3.5 space-y-3">
                            <span className="text-[10px] font-bold text-[#0D4D5E] uppercase tracking-widest block">📝 APPROFONDIMENTO MULTILINGUA</span>
                            
                            {/* Detailed Info */}
                            <div>
                              <label className="block text-[10px] text-[#417483] font-bold uppercase tracking-wider mb-1">
                                Testo di Approfondimento ({contentEditingLang.toUpperCase()})
                              </label>
                              <textarea 
                                rows={4}
                                value={getLocValue(selectedSegment, 'detailedInfo', contentEditingLang) || ""}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  updateSegment(selectedSegment.segment_id, { 
                                    [`detailedInfo_${contentEditingLang}`]: val,
                                    detailedInfo: val
                                  });
                                }}
                                className="w-full bg-white border border-[#417483]/25 rounded-lg px-3 py-2 text-xs text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none resize-none transition-all leading-relaxed"
                                placeholder="Inserisci informazioni dettagliate di approfondimento..."
                              />
                            </div>

                            {/* Image Name & Video URL */}
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[10px] text-[#0D4D5E] font-bold uppercase tracking-wider mb-1">
                                  Foto Principale ({contentEditingLang.toUpperCase()})
                                </label>
                                <input 
                                  type="text"
                                  value={getLocValue(selectedSegment, 'imageName', contentEditingLang) || ""}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    updateSegment(selectedSegment.segment_id, { 
                                      [`imageName_${contentEditingLang}`]: val,
                                      imageName: val
                                    });
                                  }}
                                  className="w-full bg-white border border-[#417483]/25 rounded-lg px-3 py-2 text-xs text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none transition-all font-mono"
                                  placeholder="es. panorama_gsies.jpg"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] text-[#0D4D5E] font-bold uppercase tracking-wider mb-1">
                                  Link Video Principale ({contentEditingLang.toUpperCase()})
                                </label>
                                <input 
                                  type="text"
                                  value={getLocValue(selectedSegment, 'videoUrl', contentEditingLang) || ""}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    updateSegment(selectedSegment.segment_id, { 
                                      [`videoUrl_${contentEditingLang}`]: val,
                                      videoUrl: val
                                    });
                                  }}
                                  className="w-full bg-white border border-[#417483]/25 rounded-lg px-3 py-2 text-xs text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none transition-all font-mono"
                                  placeholder="https://youtu.be/..."
                                />
                              </div>
                            </div>

                            {/* Multiple Photos & Links arrays */}
                            <div className="grid grid-cols-1 gap-3 border-t border-[#417483]/15 pt-3">
                              <MultiInput 
                                label={`Foto Aggiuntive (${contentEditingLang.toUpperCase()})`}
                                items={getLocValueArray(selectedSegment, 'imageNames', contentEditingLang)}
                                onChange={(newItems) => {
                                  updateSegment(selectedSegment.segment_id, {
                                    [`imageNames_${contentEditingLang}`]: newItems,
                                    imageNames: newItems
                                  });
                                }}
                                placeholder="Aggiungi nome foto (es. foto_vista_1.jpg)"
                              />
                              <MultiInput 
                                label={`Link Video Aggiuntivi (${contentEditingLang.toUpperCase()})`}
                                items={getLocValueArray(selectedSegment, 'videoUrls', contentEditingLang)}
                                onChange={(newItems) => {
                                  updateSegment(selectedSegment.segment_id, {
                                    [`videoUrls_${contentEditingLang}`]: newItems,
                                    videoUrls: newItems
                                  });
                                }}
                                placeholder="Aggiungi link video (es. https://youtu.be/...)"
                              />
                            </div>
                          </div>

                          {/* Confidenza slider */}
                          <div className="border-t border-[#417483]/15 pt-3">
                            <div className="flex justify-between items-center mb-1">
                              <label className="block text-[10px] text-[#417483] font-bold uppercase tracking-wider">Livello Confidenza ({selectedSegment.confidenza_1_5}/5)</label>
                            </div>
                            <input 
                              type="range"
                              min="1"
                              max="5"
                              value={selectedSegment.confidenza_1_5}
                              onChange={(e) => updateSegment(selectedSegment.segment_id, { confidenza_1_5: parseInt(e.target.value) })}
                              className="w-full accent-[#0D4D5E] bg-slate-100 rounded-lg appearance-none h-1.5 cursor-pointer"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <AlertCircle className="w-8 h-8 text-slate-400 mx-auto mb-3" />
                          <p className="text-xs text-[#417483] font-semibold">Seleziona prima un segmento dal tab "Segmenti" per modificarlo.</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 3: MANAGE HOTSPOTS 360 */}
                  {rightColumnTab === 'hotspots' && (
                    <div className="space-y-4 animate-fadeIn">
                      
                      {/* Hotspots Content Language Switcher */}
                      <div className="bg-[#AAD0D1]/15 p-2.5 rounded-xl border border-[#417483]/20">
                        <span className="text-[9px] uppercase font-bold text-[#0D4D5E] block mb-1.5">{getLoc("contentLanguage")}</span>
                        <div className="flex gap-2">
                          {['de', 'it', 'en'].map((lang) => (
                            <button
                              key={lang}
                              onClick={() => setContentEditingLang(lang as any)}
                              className={`flex-1 px-2.5 py-1.5 rounded text-xs font-bold uppercase transition-all ${
                                contentEditingLang === lang
                                  ? 'bg-[#0D4D5E] text-white shadow-sm'
                                  : 'bg-[#FAFBFB] text-[#417483] hover:text-[#0D4D5E] border border-[#417483]/15'
                              }`}
                            >
                              {lang === 'de' ? 'DE' : lang === 'it' ? 'IT' : 'EN'}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Hotspots List */}
                      <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                        <span className="text-[10px] text-[#417483] font-bold uppercase block mb-1">Hotspots esistenti per questa pista ({selectedTrack.hotspots.length})</span>
                        
                        {selectedTrack.hotspots.length === 0 ? (
                           <p className="text-xs text-[#417483] italic p-3 text-center border border-dashed border-[#417483]/30 rounded-xl font-sans">Nessun hotspot configurato.</p>
                        ) : (
                          selectedTrack.hotspots.map((h) => (
                            <div key={h.id} className="bg-[#FAFBFB] p-3.5 rounded-xl border border-[#417483]/15 space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-mono text-[#0D4D5E] font-bold bg-[#AAD0D1]/30 px-1.5 py-0.5 rounded">{h.id}</span>
                                <button 
                                  onClick={() => deleteHotspot(h.id)}
                                  className="text-slate-400 hover:text-red-600 p-1 rounded transition-colors"
                                  title="Elimina Hotspot"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              
                              <div className="grid grid-cols-3 gap-2">
                                <div className="col-span-2">
                                  <label className="text-[8px] text-[#417483] uppercase block font-bold">Nome Hotspot ({contentEditingLang.toUpperCase()})</label>
                                  <input 
                                    type="text" 
                                    value={getLocValue(h, 'name', contentEditingLang) || ""}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      updateHotspot(h.id, { 
                                        [`name_${contentEditingLang}`]: val,
                                        name: contentEditingLang === 'it' ? val : (h.name || val)
                                      });
                                    }}
                                    className="w-full bg-white border border-[#417483]/25 rounded px-2.5 py-1 text-[11px] text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none font-medium"
                                  />
                                </div>
                                <div>
                                  <label className="text-[8px] text-[#417483] uppercase block font-bold">Trigger (sec)</label>
                                  <input 
                                    type="number" 
                                    value={h.trigger_sec}
                                    onChange={(e) => updateHotspot(h.id, { trigger_sec: parseInt(e.target.value) || 0 })}
                                    className="w-full bg-white border border-[#417483]/25 rounded px-2 py-1 text-[11px] text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none font-mono"
                                  />
                                </div>
                              </div>
                              
                              <div>
                                <label className="text-[8px] text-[#417483] uppercase block font-bold">Panoee Tour URL</label>
                                <input 
                                  type="text" 
                                  value={h.panoee_url}
                                  onChange={(e) => updateHotspot(h.id, { panoee_url: e.target.value })}
                                  className="w-full bg-white border border-[#417483]/25 rounded px-2 py-0.5 text-[10px] text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none font-mono"
                                />
                              </div>

                              {/* NEW DEEP DIVE FIELDS FOR HOTSPOT */}
                              <div className="bg-[#AAD0D1]/10 p-2.5 rounded-lg border border-[#417483]/15 space-y-2.5 text-[10px]">
                                <span className="text-[8px] font-bold text-[#0D4D5E] uppercase tracking-wider block">📝 DETTAGLI APPROFONDIMENTO ({contentEditingLang.toUpperCase()})</span>
                                
                                <div>
                                  <label className="text-[8px] text-[#417483] uppercase block mb-0.5 font-bold">Testo Info Breve</label>
                                  <input 
                                    type="text"
                                    value={getLocValue(h, 'infoText', contentEditingLang) || ""}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      updateHotspot(h.id, { 
                                        [`infoText_${contentEditingLang}`]: val,
                                        infoText: val
                                      });
                                    }}
                                    className="w-full bg-white border border-[#417483]/20 rounded px-2 py-1 text-[10px] text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none font-medium"
                                    placeholder="Breve spiegazione del punto..."
                                  />
                                </div>

                                <div>
                                  <label className="text-[8px] text-[#417483] uppercase block mb-0.5 font-bold">Testo di Approfondimento (Lungo)</label>
                                  <textarea 
                                    rows={2.5}
                                    value={getLocValue(h, 'detailedInfo', contentEditingLang) || ""}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      updateHotspot(h.id, { 
                                        [`detailedInfo_${contentEditingLang}`]: val,
                                        detailedInfo: val
                                      });
                                    }}
                                    className="w-full bg-white border border-[#417483]/20 rounded px-2 py-1 text-[10px] text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none resize-none leading-relaxed font-medium"
                                    placeholder="Dettagli storici, naturali, aneddoti..."
                                  />
                                </div>

                                <div className="grid grid-cols-2 gap-2">
                                  <div>
                                    <label className="text-[8px] text-[#0D4D5E] uppercase block mb-0.5 font-bold">Foto Principale</label>
                                    <input 
                                      type="text"
                                      value={getLocValue(h, 'imageName', contentEditingLang) || ""}
                                      onChange={(e) => {
                                        const val = e.target.value;
                                        updateHotspot(h.id, { 
                                          [`imageName_${contentEditingLang}`]: val,
                                          imageName: val
                                        });
                                      }}
                                      className="w-full bg-white border border-[#417483]/20 rounded px-2 py-1 text-[10px] text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none font-mono"
                                      placeholder="es. panorama_info.jpg"
                                    />
                                  </div>
                                  <div>
                                    <label className="text-[8px] text-[#0D4D5E] uppercase block mb-0.5 font-bold">Video Principale</label>
                                    <input 
                                      type="text"
                                      value={getLocValue(h, 'videoUrl', contentEditingLang) || ""}
                                      onChange={(e) => {
                                        const val = e.target.value;
                                        updateHotspot(h.id, { 
                                          [`videoUrl_${contentEditingLang}`]: val,
                                          videoUrl: val
                                        });
                                      }}
                                      className="w-full bg-white border border-[#417483]/20 rounded px-2 py-1 text-[10px] text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none font-mono"
                                      placeholder="https://youtu.be/..."
                                    />
                                  </div>
                                </div>

                                {/* Multi media inputs for Hotspot */}
                                <div className="space-y-2 border-t border-[#417483]/15 pt-2 mt-2">
                                  <MultiInput 
                                    label={`Foto Aggiuntive (${contentEditingLang.toUpperCase()})`}
                                    items={getLocValueArray(h, 'imageNames', contentEditingLang)}
                                    onChange={(newItems) => {
                                      updateHotspot(h.id, {
                                        [`imageNames_${contentEditingLang}`]: newItems,
                                        imageNames: newItems
                                      });
                                    }}
                                    placeholder="Aggiungi nome foto (es. foto_vista_1.jpg)"
                                  />
                                  <MultiInput 
                                    label={`Link Video Aggiuntivi (${contentEditingLang.toUpperCase()})`}
                                    items={getLocValueArray(h, 'videoUrls', contentEditingLang)}
                                    onChange={(newItems) => {
                                      updateHotspot(h.id, {
                                        [`videoUrls_${contentEditingLang}`]: newItems,
                                        videoUrls: newItems
                                      });
                                    }}
                                    placeholder="Aggiungi link video (es. https://youtu.be/...)"
                                  />
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>

                      {/* Add Hotspot Form */}
                      <div className="bg-[#FAFBFB] p-4 rounded-xl border border-[#417483]/15 space-y-3 pt-3">
                        <span className="text-[10px] font-bold text-[#0D4D5E] uppercase tracking-wider block flex items-center gap-1.5 border-b border-[#417483]/10 pb-2">
                          <Plus className="w-3.5 h-3.5 text-[#0D4D5E]" />
                          <span>{getLoc("aggiungiHotspotManuale")}</span>
                        </span>
                        
                        <div>
                          <label className="block text-[9px] text-[#417483] font-bold mb-1 uppercase">{getLoc("nomeSegnaletica")}</label>
                          <input 
                            type="text"
                            value={newHotspotName}
                            onChange={(e) => setNewHotspotName(e.target.value)}
                            className="w-full bg-white border border-[#417483]/25 rounded px-2.5 py-1.5 text-xs text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none font-medium"
                            placeholder={uiLang === 'DE' ? "z.B. Eingang Gailtalrunde" : "Es. Ingresso Gailtalrunde"}
                          />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[9px] text-[#417483] font-bold mb-1 uppercase">{getLoc("tempoTrigger")}</label>
                            <input 
                              type="number"
                              value={newHotspotSec}
                              onChange={(e) => setNewHotspotSec(parseInt(e.target.value) || 0)}
                              className="w-full bg-white border border-[#417483]/25 rounded px-2.5 py-1.5 text-xs text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] text-[#417483] font-bold mb-1 uppercase">{getLoc("pista")}</label>
                            <span className="w-full bg-[#FAFBFB] border border-[#417483]/15 rounded px-2.5 py-1.5 text-xs text-[#417483]/80 block truncate font-bold">
                              {selectedTrack.name}
                            </span>
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-[9px] text-[#417483] font-bold mb-1 uppercase">{getLoc("linkFoto360")}</label>
                          <input 
                            type="text"
                            value={newHotspotUrl}
                            onChange={(e) => setNewHotspotUrl(e.target.value)}
                            className="w-full bg-white border border-[#417483]/25 rounded px-2.5 py-1.5 text-[10px] text-[#0D4D5E] font-mono focus:border-[#0D4D5E] focus:outline-none"
                            placeholder="https://tour.panoee.net/..."
                          />
                        </div>
                        
                        <button 
                          onClick={() => {
                            if (!newHotspotName.trim()) {
                              alert(uiLang === 'DE' ? "Bitte geben Sie einen Namen für den Hotspot ein" : "Inserisci un nome per l'hotspot");
                              return;
                            }
                            addHotspot({
                              name: newHotspotName,
                              trigger_sec: newHotspotSec,
                              panoee_url: newHotspotUrl
                            });
                            setNewHotspotName(""); // reset name only to save work
                          }}
                          className="w-full bg-[#0D4D5E] hover:bg-[#417483] text-white font-bold py-2.5 rounded-lg text-xs transition-all flex items-center justify-center gap-1 shadow-sm mt-1"
                        >
                          <Plus className="w-4 h-4 shrink-0" />
                          <span>{getLoc("aggiungiHotspotA")} {selectedTrack.name}</span>
                        </button>
                      </div>

                    </div>
                  )}

                  {/* TAB 4: WORK NOTES & INFO */}
                  {rightColumnTab === 'notes' && (
                    <div className="space-y-4 animate-fadeIn">
                      
                      {/* LAST UPDATE & VERSION CONTROLS */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-[#AAD0D1]/15 p-3 rounded-xl border border-[#417483]/20">
                          <span className="text-[9px] uppercase font-bold text-[#417483] block mb-1">{getLoc("lastUpdate")}</span>
                          <span className="text-xs font-mono font-bold text-[#0D4D5E] block">{lastUpdated}</span>
                        </div>
                        <div className="bg-[#AAD0D1]/15 p-3 rounded-xl border border-[#417483]/20">
                          <span className="text-[9px] uppercase font-bold text-[#417483] block mb-1">{getLoc("version")}</span>
                          <span className="text-xs font-mono font-bold text-[#0D4D5E] block">v{version}</span>
                        </div>
                      </div>

                      {/* General Fields Section */}
                      <div className="bg-[#FAFBFB] p-4 rounded-xl border border-[#417483]/15 space-y-4">
                        <span className="text-[10px] font-bold text-[#0D4D5E] uppercase tracking-wider block border-b border-[#417483]/10 pb-2">
                          ⚙️ {uiLang === 'DE' ? 'Allgemeine Felder bearbeiten' : 'Modifica Campi Generali Pista'}
                        </span>

                        {/* Localized fields selection */}
                        <div className="space-y-1">
                          <label className="block text-[9px] uppercase font-bold text-[#417483]">{getLoc("contentLanguage")}</label>
                          <div className="flex gap-1 bg-[#AAD0D1]/10 p-1 rounded-lg border border-[#417483]/10">
                            {['de', 'it', 'en'].map((lang) => (
                              <button
                                key={lang}
                                type="button"
                                onClick={() => setContentEditingLang(lang as any)}
                                className={`flex-1 py-1 rounded text-[10px] font-bold uppercase transition-all ${
                                  contentEditingLang === lang
                                    ? 'bg-[#0D4D5E] text-white shadow-xs'
                                    : 'text-[#417483] hover:text-[#0D4D5E]'
                                }`}
                              >
                                {lang === 'de' ? 'DE' : lang === 'it' ? 'IT' : 'EN'}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Descrizione Sotto il Titolo */}
                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-[#0D4D5E]">
                            📝 {uiLang === 'DE' ? 'Beschreibung unter dem Titel' : 'Descrizione sotto il titolo'} ({contentEditingLang.toUpperCase()})
                          </label>
                          <textarea
                            rows={3}
                            value={getLocValue(selectedTrack, 'description', contentEditingLang) || ""}
                            onChange={(e) => {
                              const val = e.target.value;
                              updateTrackField(`description_${contentEditingLang}`, val);
                              if (contentEditingLang === 'it' || !selectedTrack.description) {
                                updateTrackField('description', val);
                              }
                            }}
                            className="w-full bg-white border border-[#417483]/25 rounded-lg p-2.5 text-xs text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none transition-all font-medium leading-normal"
                            placeholder={uiLang === 'DE' ? 'Beschreibung eingeben...' : 'Inserisci descrizione...'}
                          />
                        </div>

                        {/* Garantie / Opening Guarantee */}
                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-[#0D4D5E]">
                            ❄️ {uiLang === 'DE' ? 'Garantie & Pistenqualität Info' : 'Info Garanzia & Qualità Pista'} ({contentEditingLang.toUpperCase()})
                          </label>
                          <textarea
                            rows={2}
                            value={getLocValue(selectedTrack, 'openingGuarantee', contentEditingLang) || ""}
                            onChange={(e) => {
                              const val = e.target.value;
                              updateTrackField(`openingGuarantee_${contentEditingLang}`, val);
                              if (contentEditingLang === 'it' || !selectedTrack.openingGuarantee) {
                                updateTrackField('openingGuarantee', val);
                              }
                            }}
                            className="w-full bg-white border border-[#417483]/25 rounded-lg p-2.5 text-xs text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none transition-all font-medium leading-normal"
                            placeholder={uiLang === 'DE' ? 'Garantie-Info eingeben...' : 'Inserisci info garanzia...'}
                          />
                        </div>

                        {/* Default Fallback Fields */}
                        <div className="pt-2.5 border-t border-[#417483]/10 space-y-2.5">
                          <span className="text-[9px] font-bold text-[#417483] uppercase tracking-wider block">
                            ⚠️ {uiLang === 'DE' ? 'Standard-Fallbacks (Wenn Übersetzung fehlt)' : 'Campi di Default (Se manca la traduzione)'}
                          </span>

                          <div className="space-y-1">
                            <label className="block text-[10px] font-medium text-[#417483]">
                              {uiLang === 'DE' ? 'Standard-Beschreibung (Fallback)' : 'Descrizione Standard (Fallback)'}
                            </label>
                            <textarea
                              rows={2}
                              value={selectedTrack.description || ""}
                              onChange={(e) => updateTrackField('description', e.target.value)}
                              className="w-full bg-white border border-[#417483]/20 rounded-lg p-2 text-xs text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none font-medium leading-normal"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block text-[10px] font-medium text-[#417483]">
                              {uiLang === 'DE' ? 'Standard-Garantie (Fallback)' : 'Garanzia Standard (Fallback)'}
                            </label>
                            <input
                              type="text"
                              value={selectedTrack.openingGuarantee || ""}
                              onChange={(e) => updateTrackField('openingGuarantee', e.target.value)}
                              className="w-full bg-white border border-[#417483]/20 rounded-lg px-2.5 py-1.5 text-xs text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none font-medium"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Work Notes */}
                      <div className="space-y-2">
                        <label className="block text-[10px] font-bold text-[#417483] uppercase tracking-wider">🗒️ {getLoc("noteLavoroPista")}</label>
                        <textarea
                          rows={3}
                          value={selectedTrack.workNotes}
                          onChange={(e) => updateTrackNotes(e.target.value)}
                          className="w-full bg-white border border-[#417483]/25 rounded-lg p-3 text-xs text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none leading-relaxed transition-all resize-none font-medium"
                          placeholder={getLoc("notePlaceholder")}
                        />
                      </div>

                      {/* GPX URL Editor (Fully manual inputs list) */}
                      <div className="space-y-2">
                        <label className="block text-[10px] font-bold text-[#417483] uppercase tracking-wider">🗺️ {uiLang === 'DE' ? 'GPX-Tracks bearbeiten (Manuell)' : 'Gestisci Link GPX Pista (Modifica a mano)'}</label>
                        <div className="space-y-2">
                          {(selectedTrack.gpxUrls || []).map((url, i) => (
                            <div key={i} className="flex gap-2 items-center">
                              <input 
                                type="text"
                                value={url}
                                onChange={(e) => {
                                  const updated = [...(selectedTrack.gpxUrls || [])];
                                  updated[i] = e.target.value;
                                  updateTrackGpxUrls(updated);
                                }}
                                className="flex-1 bg-white border border-[#417483]/25 rounded-lg px-2.5 py-1.5 text-xs text-[#0D4D5E] font-mono focus:border-[#0D4D5E] focus:outline-none font-semibold shadow-sm"
                                placeholder="https://..."
                              />
                              <button 
                                onClick={() => {
                                  const updated = (selectedTrack.gpxUrls || []).filter((_, idx) => idx !== i);
                                  updateTrackGpxUrls(updated);
                                }}
                                className="text-red-500 hover:text-red-700 hover:bg-red-50 border border-red-200/60 rounded-lg px-2.5 py-1.5 text-[10px] font-bold shrink-0 transition-colors"
                                title="Rimuovi"
                              >
                                {uiLang === 'DE' ? 'Rimuovere' : 'Rimuovi'}
                              </button>
                            </div>
                          ))}
                          
                          <div className="flex gap-2 mt-1">
                            <input 
                              type="text"
                              id="new-gpx-url"
                              placeholder={uiLang === 'DE' ? 'Neuer GPX Link (z.B. https://...)' : 'Nuovo Link GPX (es. https://...)'}
                              className="flex-1 bg-white border border-[#417483]/25 rounded-lg px-2.5 py-1.5 text-xs text-[#0D4D5E] focus:border-[#0D4D5E] focus:outline-none font-medium"
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  const val = (e.target as HTMLInputElement).value.trim();
                                  if (val) {
                                    const current = selectedTrack.gpxUrls || [];
                                    updateTrackGpxUrls([...current, val]);
                                    (e.target as HTMLInputElement).value = '';
                                  }
                                }
                              }}
                            />
                            <button 
                              onClick={() => {
                                const el = document.getElementById('new-gpx-url') as HTMLInputElement;
                                if (el && el.value.trim()) {
                                  const current = selectedTrack.gpxUrls || [];
                                  updateTrackGpxUrls([...current, el.value.trim()]);
                                  el.value = '';
                                }
                              }}
                              className="bg-[#0D4D5E] hover:bg-[#417483] text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors shrink-0"
                            >
                              {uiLang === 'DE' ? 'Hinzufügen' : 'Aggiungi'}
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Change Logbook Timeline */}
                      <div className="bg-[#FAFBFB] p-4 rounded-xl border border-[#417483]/15 space-y-3.5 pt-3">
                        <span className="text-[10px] font-bold text-[#0D4D5E] uppercase tracking-wider block flex items-center gap-1.5 border-b border-[#417483]/10 pb-2">
                          <History className="w-3.5 h-3.5 text-[#0D4D5E]" />
                          <span>{getLoc("logbookTitle")}</span>
                        </span>
                        
                        {/* Timeline logs */}
                        <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                          {logbook.map((log, index) => (
                            <div key={index} className="bg-white p-2.5 rounded border border-[#417483]/15 text-[10px] leading-normal font-sans">
                              <div className="flex justify-between items-start gap-1">
                                <span className="font-bold text-[#0D4D5E] flex items-center gap-1">
                                  <User className="w-2.5 h-2.5" />
                                  <span>{log.author}</span>
                                </span>
                                <span className="text-[#417483] font-mono text-[8px] shrink-0 font-semibold">
                                  {new Date(log.timestamp).toLocaleDateString(uiLang === 'DE' ? 'de-DE' : 'it-IT', {hour: '2-digit', minute:'2-digit'})}
                                </span>
                              </div>
                              <p className="text-[#417483] mt-1 font-medium">{log.description}</p>
                              <div className="text-[8px] text-slate-400 mt-1 italic font-semibold">
                                Track: {log.trackName}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Add Log form */}
                        <div className="space-y-2 border-t border-[#417483]/10 pt-3">
                          <span className="text-[9px] font-bold text-[#417483] block uppercase">{getLoc("addLogEntry")}</span>
                          <div className="grid grid-cols-2 gap-2">
                            <input 
                              type="text"
                              value={logAuthor}
                              onChange={(e) => setLogAuthor(e.target.value)}
                              className="bg-white border border-[#417483]/25 rounded px-2.5 py-1 text-[11px] text-[#0D4D5E] focus:outline-none focus:border-[#0D4D5E] font-medium"
                              placeholder={getLoc("authorPlaceholder")}
                            />
                            <span className="text-[9px] text-[#417483] flex items-center font-bold leading-tight">
                              {getLoc("logAuthorLabel")}
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <input 
                              type="text"
                              value={logDesc}
                              onChange={(e) => setLogDesc(e.target.value)}
                              className="flex-1 bg-white border border-[#417483]/25 rounded px-2.5 py-1 text-[11px] text-[#0D4D5E] focus:outline-none focus:border-[#0D4D5E] font-medium"
                              placeholder={getLoc("descPlaceholder")}
                            />
                            <button
                              type="button"
                              onClick={handleManualLogSubmit}
                              className="bg-[#0D4D5E] hover:bg-[#417483] text-white text-[10px] font-bold px-3 py-1 rounded transition-all shrink-0"
                            >
                              + Add
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="p-3.5 bg-[#FAFBFB] rounded-xl border border-[#417483]/15 space-y-2">
                        <span className="text-[10px] font-bold text-[#0D4D5E] uppercase tracking-widest block">💡 {getLoc("comeFunzionaExport")}</span>
                        <p className="text-xs text-[#417483] leading-normal font-medium font-sans">
                          {getLoc("exportSpiegazione")}
                        </p>
                      </div>

                    </div>
                  )}

                </div>

              </div>

            </div>
          ) : (
            /* JSON Tab View */
            <div className="bg-white rounded-2xl border border-[#417483]/20 p-6 shadow-md shadow-[#0D4D5E]/5 relative animate-fadeIn">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-base text-[#0D4D5E]">{getLoc("esportazioneJson")}</h3>
                  <p className="text-xs text-[#417483] mt-1 font-medium">{getLoc("conformeSchemaRichiesto")}</p>
                </div>
                <button
                  onClick={handleCopy}
                  className="flex items-center space-x-1.5 bg-[#0D4D5E] hover:bg-[#417483] text-white text-xs font-bold px-4.5 py-2.5 rounded-lg transition-all shadow-sm"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{uiLang === 'DE' ? 'Kopiert!' : 'Copiato!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{uiLang === 'DE' ? 'Code kopieren' : 'Copia Codice'}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="relative rounded-xl overflow-hidden border border-[#417483]/15 bg-[#FAFBFB] p-4">
                <pre className="text-xs text-[#0D4D5E] font-mono overflow-x-auto leading-relaxed max-h-[550px]">
                  {jsonOutput}
                </pre>
              </div>
            </div>
          )
        )}

      </main>
      
      {/* Footer */}
      <footer className="border-t border-[#417483]/10 py-8 bg-white/60 mt-16 text-xs text-[#417483] text-center font-bold">
        <p>&copy; {new Date().getFullYear()} Dolomiti NordicSki. {uiLang === 'DE' ? '360°-Videoanalyse und -segmentierung.' : 'Analisi e segmentazione video 360°.'}</p>
      </footer>
    </div>
  );
}

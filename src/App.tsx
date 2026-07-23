import React, { useState } from 'react';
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
  Play
} from 'lucide-react';

interface Segment {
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
}

interface Hotspot {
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
}

interface Track {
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

const initialTracksData: Track[] = [
  {
    "id": "val-casies",
    "prefix": "L09",
    "name": "Val Casies / Gsiesertal",
    "name_de": "Gsiesertal / Val Casies",
    "name_it": "Val Casies / Gsiesertal",
    "name_en": "Gsiesertal Valley / Val Casies",
    "subName": "St. Magdalena - Talschluss",
    "subName_de": "St. Magdalena - Talschluss",
    "subName_it": "St. Magdalena - Talschluss",
    "subName_en": "St. Magdalena - Valley Head",
    "videoId": "xnXAJmemRpI",
    "durationText": "07:33 (453s)",
    "videoTitle": "DolomitiNordicSki Val Casies 360",
    "description": "Segmentazione narrativa del footage accelerato 6x delle piste St. Magdalena - Talschluss e Rundkurs Mooswald. Piste preparate con eccellenza e garanzia di innevamento dall'8 dicembre. Sullo sfondo della valle aperta si stagliano le spettacolari e panoramiche Dolomiti di Braies.",
    "description_de": "Narrative Segmentierung des 6-fach beschleunigten Filmmaterials der Loipen St. Magdalena – Talschluss und des Rundkurs Mooswald. Die Loipen sind ab dem 8. Dezember hervorragend präpariert und schneesicher. Im Hintergrund des weiten Tals erheben sich die spektakulären und panoramareichen Pragser Dolomiten.",
    "description_it": "Segmentazione narrativa del footage accelerato 6x delle piste St. Magdalena - Talschluss e Rundkurs Mooswald. Piste preparate con eccellenza e garanzia di innevamento dall'8 dicembre. Sullo sfondo della valle aperta si stagliano le spettacolari e panoramiche Dolomiti di Braies.",
    "description_en": "A narrative segmentation of the 6x accelerated footage of the St. Magdalena – Valley Head and Mooswald Loop cross-country ski trails. The trails are perfectly groomed with guaranteed snow from December 8th. In the backdrop of the open valley, the spectacular and panoramic Pragser Dolomites majestically rise.",
    "pisteText": "St. Magdalena - Talschluss e Rundkurs Mooswald",
    "pisteText_de": "St. Magdalena – Talschluss und Rundkurs Mooswald",
    "pisteText_it": "St. Magdalena - Talschluss e Rundkurs Mooswald",
    "pisteText_en": "St. Magdalena – Valley Head and Mooswald Loop",
    "openingGuarantee": "Garanzia di apertura piste dall'8 dicembre con battitura impeccabile ad alta qualità Dolomiti NordicSki.",
    "openingGuarantee_de": "Öffnungsgarantie der Loipen ab 8. Dezember mit einwandfreier Präparierung in hoher Dolomiti NordicSki Qualität.",
    "openingGuarantee_it": "Garanzia di apertura piste dall'8 dicembre con battitura impeccabile ad alta qualità Dolomiti NordicSki.",
    "openingGuarantee_en": "Guaranteed trail opening from December 8th with impeccable, high-quality Dolomiti NordicSki grooming.",
    "scenicDetails": "Sullo sfondo della splendida valle aperta si vedono le maestose e innevate Dolomiti di Braies.",
    "scenicDetails_de": "Im Hintergrund des weiten, offenen Tals sind die majestätischen und schneebedeckten Pragser Dolomiten zu sehen.",
    "scenicDetails_it": "Sullo sfondo della splendida valle aperta si vedono le maestose e innevate Dolomiti di Braies.",
    "scenicDetails_en": "In the background of the splendid open valley, the majestic and snow-covered Pragser Dolomites are visible.",
    "workNotes": "Rilevati tutti i punti chiave di raccordo con i masi e il bosco Mooswald. Pista pronta.",
    "hotspots": [
      {
        "id": "H09-01",
        "name": "Centro Fondo S. Maddalena 360°",
        "trigger_sec": 15,
        "panoee_url": "https://tour.panoee.net/69ef35551f0f6b7c7468f0bb",
        "name_it": "Centro Fondo S. Maddalena 360°",
        "name_de": "Langlaufzentrum St. Magdalena 360°",
        "name_en": "St. Magdalena Cross-Country Ski Centre 360°"
      },
      {
        "id": "H09-02",
        "name": "Rundkurs Mooswald Vista Braies 360°",
        "trigger_sec": 260,
        "panoee_url": "https://tour.panoee.net/69ef35551f0f6b7c7468f0bb",
        "name_it": "Rundkurs Mooswald Vista Braies 360°",
        "name_de": "Rundkurs Mooswald mit Blick auf die Pragser Dolomiten 360°",
        "name_en": "Mooswald Loop with Braies Dolomites View 360°"
      }
    ],
    "segments": [
      {
        "segment_id": "L09-01a",
        "start_sec": 0,
        "end_sec": 45,
        "duration_sec": 45,
        "label": "S. Maddalena - Centro Abitato",
        "tag": "Comunità / Rete locale",
        "highlight_descrizione_visiva": "Il video si apre con la vista del villaggio di St. Magdalena, mostrando le prime case, campi innevati e la sagoma della caratteristica chiesa sullo sfondo. La pista emerge direttamente dall'abitato, evidenziando l'integrazione del percorso nella vita locale e quotidiana.",
        "perche_tenerlo": "Mostra l'immersione della pista nel contesto della comunità locale fin dai primi istanti, valorizzando St. Magdalena as punto di partenza e parte integrante dell'esperienza sciistica quotidiana e abitata.",
        "confidenza_1_5": 5,
        "label_it": "S. Maddalena - Centro Abitato",
        "tag_it": "Comunità / Rete locale",
        "highlight_descrizione_visiva_it": "Il video si apre con la vista del villaggio di St. Magdalena, mostrando le prime case, campi innevati e la sagoma della caratteristica chiesa sullo sfondo. La pista emerge direttamente dall'abitato, evidenziando l'integrazione del percorso nella vita locale e quotidiana.",
        "perche_tenerlo_it": "Mostra l'immersione della pista nel contesto della comunità locale fin dai primi istanti, valorizzando St. Magdalena as punto di partenza e parte integrante dell'esperienza sciistica quotidiana e abitata.",
        "label_de": "St. Magdalena – Dorfzentrum",
        "label_en": "St. Magdalena – Village Centre",
        "tag_de": "Gemeinschaft / Lokales Netzwerk",
        "tag_en": "Community / Local Network",
        "highlight_descrizione_visiva_de": "Das Video beginnt mit dem Blick auf das Dorf St. Magdalena, zeigt die ersten Häuser, verschneite Felder und die charakteristische Kirche im Hintergrund. Die Loipe führt direkt aus dem Ort und betont die nahtlose Integration des Weges in das lokale, alltägliche Leben.",
        "highlight_descrizione_visiva_en": "The video opens with a view of the village of St. Magdalena, showing the first houses, snowy fields, and the silhouette of the characteristic church in the background. The trail emerges directly from the village, highlighting the integration of the route into local and daily life.",
        "perche_tenerlo_de": "Es zeigt die Einbettung der Loipe in das lokale Gemeinschaftsleben von den ersten Augenblicken an und hebt St. Magdalena als Ausgangspunkt und integralen Bestandteil des täglichen und belebten Langlauferlebnisses hervor.",
        "perche_tenerlo_en": "This segment shows the trail's immersion within the local community from the very first moments, highlighting St. Magdalena as a starting point and an integral part of the daily and vibrant skiing experience."
      },
      {
        "segment_id": "L09-01b",
        "start_sec": 200,
        "end_sec": 260,
        "duration_sec": 60,
        "label": "Talschluss & Talschlusshütte",
        "tag": "Comunità / Rete locale",
        "highlight_descrizione_visiva": "Arrivo al Talschluss (fine valle). Si visualizza la Talschlusshütte e altre tradizionali strutture ricettive alpine poste direttamente lungo il percorso lineare, incorniciate da maestose vette innevate. Si notano i punti di ristoro ed elementi della vita alpina.",
        "perche_tenerlo": "Sottolinea la presenza di servizi ricettivi e luoghi di ristoro tipici direttamente lungo la pista da sci, mostrando il connubio perfetto tra attività sportiva e cultura dell'ospitalità locale.",
        "confidenza_1_5": 5,
        "label_it": "Talschluss & Talschlusshütte",
        "tag_it": "Comunità / Rete locale",
        "highlight_descrizione_visiva_it": "Arrivo al Talschluss (fine valle). Si visualizza la Talschlusshütte e altre tradizionali strutture ricettive alpine poste direttamente lungo il percorso lineare, incorniciate da maestose vette innevate. Si notano i punti di ristoro ed elementi della vita alpina.",
        "perche_tenerlo_it": "Sottolinea la presenza di servizi ricettivi e luoghi di ristoro tipici direttamente lungo la pista da sci, mostrando il connubio perfetto tra attività sportiva e cultura dell'ospitalità locale.",
        "label_de": "Talschluss & Talschlusshütte",
        "label_en": "Valley Head & Talschlusshütte",
        "tag_de": "Gemeinschaft / Lokales Netzwerk",
        "tag_en": "Community / Local Network",
        "highlight_descrizione_visiva_de": "Ankunft am Talschluss (Ende des Tals). Es werden die Talschlusshütte und andere traditionelle alpine Unterkünfte direkt entlang der linearen Strecke gezeigt, umrahmt von majestätischen schneebedeckten Gipfeln. Rastplätze und Elemente des alpinen Lebens sind erkennbar.",
        "highlight_descrizione_visiva_en": "Arrival at the Talschluss (valley head). The Talschlusshütte and other traditional alpine accommodations are visible directly along the linear route, framed by majestic snow-covered peaks. Refreshment points and elements of alpine life are noticeable.",
        "perche_tenerlo_de": "Betont die Präsenz von Unterkünften und typischen Einkehrmöglichkeiten direkt entlang der Loipe und zeigt die perfekte Symbiose zwischen sportlicher Aktivität und lokaler Gastfreundschaft.",
        "perche_tenerlo_en": "This highlights the presence of typical accommodations and refreshment points directly along the ski trail, showcasing the perfect combination of sporting activity and local hospitality culture."
      },
      {
        "segment_id": "L09-01c",
        "start_sec": 400,
        "end_sec": 453,
        "duration_sec": 53,
        "label": "Rientro a St. Magdalena & Dolomiti di Braies",
        "tag": "Comunità / Rete locale",
        "highlight_descrizione_visiva": "Il loop finale si riavvicina al centro di St. Magdalena. Sullo sfondo dell'ampia e soleggiata valle aperta, si stagliano in tutta la loro maestosa magnificenza le innevate Dolomiti di Braies, offrendo un panorama altamente suggestivo.",
        "perche_tenerlo": "Rafforza la natura circolare del tracciato, la sua prossimità alla comunità residente, e valorizza l'alto impatto paesaggistico e l'emozione visiva dello sciatore.",
        "confidenza_1_5": 5,
        "label_it": "Rientro a St. Magdalena & Dolomiti di Braies",
        "tag_it": "Comunità / Rete locale",
        "highlight_descrizione_visiva_it": "Il loop finale si riavvicina al centro di St. Magdalena. Sullo sfondo dell'ampia e soleggiata valle aperta, si stagliano in tutta la loro maestosa magnificenza le innevate Dolomiti di Braies, offrendo un panorama altamente suggestivo.",
        "perche_tenerlo_it": "Rafforza la natura circolare del tracciato, la sua prossimità alla comunità residente, e valorizza l'alto impatto paesaggistico e l'emozione visiva dello sciatore.",
        "label_de": "Rückkehr nach St. Magdalena & Pragser Dolomiten",
        "label_en": "Return to St. Magdalena & Pragser Dolomites",
        "tag_de": "Gemeinschaft / Lokales Netzwerk",
        "tag_en": "Community / Local Network",
        "highlight_descrizione_visiva_de": "Der letzte Rundkurs nähert sich wieder dem Zentrum von St. Magdalena. Vor dem Hintergrund des weiten und sonnigen offenen Tals erheben sich die schneebedeckten Pragser Dolomiten in ihrer ganzen majestätischen Pracht und bieten ein äußerst beeindruckendes Panorama.",
        "highlight_descrizione_visiva_en": "The final loop approaches the centre of St. Magdalena. Against the backdrop of the wide and sunny open valley, the snow-covered Pragser Dolomites rise in all their majestic magnificence, offering a highly evocative panorama.",
        "perche_tenerlo_de": "Betont den Rundkurscharakter der Strecke, ihre Nähe zur örtlichen Gemeinschaft und hebt die beeindruckende Landschaft und das visuelle Erlebnis für den Skifahrer hervor.",
        "perche_tenerlo_en": "This reinforces the circular nature of the trail, its proximity to the resident community, and enhances the high scenic impact and visual emotion for the skier."
      },
      {
        "segment_id": "L09-02a",
        "start_sec": 45,
        "end_sec": 135,
        "duration_sec": 90,
        "label": "Pista Ampia & Segnaletica Mooswald",
        "tag": "Sport accessibile",
        "highlight_descrizione_visiva": "Tratto di pista estremamente ampio, perfettamente battuto sia per la tecnica classica che per lo skating. Sono visibili cartelli segnaletici del percorso Dolomiti NordicSki e sciate fluide in uno spazio inclusivo e sicuro, privo di barriere e dislivelli proibitivi.",
        "perche_tenerlo": "Esempio perfetto di sport accessibile e inclusivo, dove la larghezza della pista, l'eccellente battitura e la chiara segnaletica offrono un ambiente accogliente per sciatori di ogni livello ed età.",
        "confidenza_1_5": 5,
        "label_it": "Pista Ampia & Segnaletica Mooswald",
        "tag_it": "Sport accessibile",
        "highlight_descrizione_visiva_it": "Tratto di pista estremamente ampio, perfettamente battuto sia per la tecnica classica che per lo skating. Sono visibili cartelli segnaletici del percorso Dolomiti NordicSki e sciate fluide in uno spazio inclusivo e sicuro, privo di barriere e dislivelli proibitivi.",
        "perche_tenerlo_it": "Esempio perfetto di sport accessibile e inclusivo, dove la larghezza della pista, l'eccellente battitura e la chiara segnaletica offrono un ambiente accogliente per sciatori di ogni livello ed età.",
        "label_de": "Breite Loipe & Beschilderung Mooswald",
        "label_en": "Wide Trail & Mooswald Signage",
        "tag_de": "Barrierefreier Sport",
        "tag_en": "Accessible Sport",
        "highlight_descrizione_visiva_de": "Ein extrem breiter Loipenabschnitt, perfekt präpariert sowohl für die klassische Technik als auch für Skating. Deutliche Wegweiser der Dolomiti NordicSki Strecke sind sichtbar, und sanftes Gleiten in einem inklusiven und sicheren Raum ohne Barrieren oder prohibitive Höhenunterschiede ist möglich.",
        "highlight_descrizione_visiva_en": "An extremely wide trail section, perfectly groomed for both classic and skating techniques. Dolomiti NordicSki trail markers are visible, along with smooth skiing in an inclusive and safe space, free from barriers or prohibitive elevation changes.",
        "perche_tenerlo_de": "Ein perfektes Beispiel für zugänglichen und inklusiven Sport, bei dem die Breite der Loipe, die exzellente Präparierung und die klare Beschilderung eine einladende Umgebung für Skiläufer aller Niveaus und Altersgruppen bieten.",
        "perche_tenerlo_en": "A perfect example of accessible and inclusive sport, where the width of the trail, excellent grooming, and clear signage offer a welcoming environment for skiers of all levels and ages."
      },
      {
        "segment_id": "L09-02b",
        "start_sec": 260,
        "end_sec": 360,
        "duration_sec": 100,
        "label": "Rundkurs Mooswald - Flussi di Sciatori",
        "tag": "Sport accessibile",
        "highlight_descrizione_visiva": "Attraversamento del bosco del Mooswald lungo tracciati spaziosi, pianeggianti e sinuosi. Si incontra segnaletica turistica chiara e flussi ordinati di sciatori in movimento che confermano l'alta frequentazione quotidiana del percorso.",
        "perche_tenerlo": "Evidenzia l'alta accessibilità e la fruibilità ricreativa della pista, valorizzando la sicurezza garantita dalla segnaletica costante e dai profili altimetrici dolci all'interno del suggestivo bosco.",
        "confidenza_1_5": 5,
        "label_it": "Rundkurs Mooswald - Flussi di Sciatori",
        "tag_it": "Sport accessibile",
        "highlight_descrizione_visiva_it": "Attraversamento del bosco del Mooswald lungo tracciati spaziosi, pianeggianti e sinuosi. Si incontra segnaletica turistica chiara e flussi ordinati di sciatori in movimento che confermano l'alta frequentazione quotidiana del percorso.",
        "perche_tenerlo_it": "Evidenzia l'alta accessibilità e la fruibilità ricreativa della pista, valorizzando la sicurezza garantita dalla segnaletica costante e dai profili altimetrici dolci all'interno del suggestivo bosco.",
        "label_de": "Rundkurs Mooswald – Skiläuferströme",
        "label_en": "Mooswald Loop – Streams of Skiers",
        "tag_de": "Barrierefreier Sport",
        "tag_en": "Accessible Sport",
        "highlight_descrizione_visiva_de": "Durchquerung des Mooswaldes auf geräumigen, flachen und gewundenen Loipen. Man trifft auf klare touristische Beschilderung und geordnete Ströme von Skiläufern, die die hohe tägliche Frequenz der Strecke bestätigen.",
        "highlight_descrizione_visiva_en": "Crossing the Mooswald forest along spacious, flat, and winding trails. Clear tourist signage is encountered, along with orderly streams of moving skiers, confirming the high daily frequency of the route.",
        "perche_tenerlo_de": "Betont die hohe Zugänglichkeit und den Erholungswert der Loipe, wobei die durch ständige Beschilderung und sanfte Höhenprofile im malerischen Wald garantierte Sicherheit hervorgehoben wird.",
        "perche_tenerlo_en": "This highlights the high accessibility and recreational usability of the trail, emphasizing the safety guaranteed by consistent signage and gentle elevation profiles within the evocative forest."
      },
      {
        "segment_id": "L09-03",
        "start_sec": null,
        "end_sec": null,
        "duration_sec": 0,
        "label": "Visuale Aerea del Tracciato",
        "tag": "Tecnologia percorso / GPX",
        "highlight_descrizione_visiva": "Non visibile nel footage. Trattandosi interamente di una ripresa POV continuativa al livello della neve accelerata 6x per simulare l'esperienza reale dello sciatore sul tracciato, non sono presenti riprese aeree da drone o dall'alto del paesaggio.",
        "perche_tenerlo": "Nessun segmento aereo disponibile in questa tipologia di video POV; il tracciato viene documentato esclusivamente ad altezza uomo per scopi immersivi e di simulazione percorso.",
        "confidenza_1_5": 5,
        "label_it": "Visuale Aerea del Tracciato",
        "tag_it": "Tecnologia percorso / GPX",
        "highlight_descrizione_visiva_it": "Non visibile nel footage. Trattandosi interamente di una ripresa POV continuativa al livello della neve accelerata 6x per simulare l'esperienza reale dello sciatore sul tracciato, non sono presenti riprese aeree da drone o dall'alto del paesaggio.",
        "perche_tenerlo_it": "Nessun segmento aereo disponibile in questa tipologia di video POV; il tracciato viene documentato esclusivamente ad altezza uomo per scopi immersivi e di simulazione percorso.",
        "label_de": "Luftaufnahme der Loipe",
        "label_en": "Aerial View of the Trail",
        "tag_de": "Streckentechnologie / GPX",
        "tag_en": "Trail Technology / GPX",
        "highlight_descrizione_visiva_de": "Im Filmmaterial nicht sichtbar. Da es sich ausschließlich um eine kontinuierliche POV-Aufnahme auf Schneeniveau handelt, die 6-fach beschleunigt wurde, um das reale Skifahrerlebnis auf der Loipe zu simulieren, sind keine Drohnenaufnahmen oder Luftaufnahmen der Landschaft vorhanden.",
        "highlight_descrizione_visiva_en": "Not visible in the footage. As this is entirely a continuous POV shot at snow level, accelerated 6x to simulate the skier's real experience on the trail, there are no drone or aerial shots of the landscape.",
        "perche_tenerlo_de": "Kein Luftbildsegment in diesem POV-Videotyp verfügbar; die Loipe wird ausschließlich aus Augenhöhe dokumentiert, um immersive Zwecke und Streckensimulation zu erreichen.",
        "perche_tenerlo_en": "No aerial segment is available in this type of POV video; the trail is documented exclusively at eye-level for immersive purposes and trail simulation."
      }
    ],
    "gpxUrls": [
      "https://www.dolomititenero.it/gpx/gsiesertal-val-casies.gpx"
    ]
  },
  {
    "id": "osttirol",
    "prefix": "L10",
    "name": "Osttirol / Obertilliach",
    "subName": "Stadio del Biathlon",
    "videoId": "K1zvKMSDBqw",
    "durationText": "11:21 (681s)",
    "videoTitle": "DolomitiNordicSki Osttirol 360",
    "description": "Segmentazione narrativa del footage accelerato 6x delle piste Leitertalrunde e Gailrunde, registrato a partire dallo stadio del Biathlon. Eccellenza tecnica e innevamento garantito dall'8 dicembre con moderna tecnologia di snowfarming.",
    "pisteText": "Leitertalrunde e Gailrunde",
    "openingGuarantee": "Stagione invernale e sciabilità ottimale garantite a partire dall'8 dicembre grazie anche alle moderne riserve di snowfarming ad Obertilliach.",
    "scenicDetails": "Vallata incontaminata circondata dalle Alpi Carniche, con tracciati tecnici di livello mondiale.",
    "workNotes": "Aggiunti hotspot per l'ingresso delle due piste Leitertalrunde e Gailrunde con segnaletica, e configurato l'hotspot trigger dello snowfarming al secondo 10.",
    "hotspots": [
      {
        "id": "H10-01",
        "name": "Hotspot Obertilliach 360° - Snowfarming",
        "trigger_sec": 10,
        "panoee_url": "https://tour.panoee.net/69ef35dcba25600ce14ff749",
        "name_it": "Hotspot Obertilliach 360° - Snowfarming",
        "name_de": "Hotspot Obertilliach 360° - Snowfarming",
        "name_en": "Hotspot Obertilliach 360° - Snowfarming"
      },
      {
        "id": "H10-02",
        "name": "Bivio Leitertalrunde 360°",
        "trigger_sec": 180,
        "panoee_url": "https://tour.panoee.net/69ef35dcba25600ce14ff749",
        "name_it": "Bivio Leitertalrunde 360°",
        "name_de": "Abzweigung Leitertalrunde 360°",
        "name_en": "Leitertalrunde Junction 360°"
      },
      {
        "id": "H10-03",
        "name": "Innesto Gailrunde 360°",
        "trigger_sec": 300,
        "panoee_url": "https://tour.panoee.net/69ef35dcba25600ce14ff749",
        "name_it": "Innesto Gailrunde 360°",
        "name_de": "Einstieg Gailrunde 360°",
        "name_en": "Gailrunde Connection 360°"
      }
    ],
    "segments": [
      {
        "segment_id": "L10-01",
        "start_sec": 0,
        "end_sec": 45,
        "duration_sec": 45,
        "label": "Biathlonzentrum Obertilliach",
        "tag": "Biathlon / Rete alpina",
        "highlight_descrizione_visiva": "Partenza e transito all'interno dello stadio del Biathlonzentrum Obertilliach. Sono chiaramente visibili sulla destra le linee di tiro e i bersagli bianchi del poligono, le bandiere dei partner e degli sponsor, e le principali strutture di servizio dello stadio con le imponenti montagne innevate sullo sfondo.",
        "perche_tenerlo": "Introduce l'infrastruttura sportiva d'eccellenza della pista, caratterizzando immediatamente il tracciato come impianto di allenamento di livello internazionale e punto di snodo nevralgico della rete alpina.",
        "confidenza_1_5": 5,
        "label_it": "Biathlonzentrum Obertilliach",
        "tag_it": "Biathlon / Rete alpina",
        "highlight_descrizione_visiva_it": "Partenza e transito all'interno dello stadio del Biathlonzentrum Obertilliach. Sono chiaramente visibili sulla destra le linee di tiro e i bersagli bianchi del poligono, le bandiere dei partner e degli sponsor, e le principali strutture di servizio dello stadio con le imponenti montagne innevate sullo sfondo.",
        "perche_tenerlo_it": "Introduce l'infrastruttura sportiva d'eccellenza della pista, caratterizzando immediatamente il tracciato come impianto di allenamento di livello internazionale e punto di snodo nevralgico della rete alpina.",
        "label_de": "Biathlonzentrum Obertilliach",
        "label_en": "Obertilliach Biathlon Centre",
        "tag_de": "Biathlon / Alpenweites Netz",
        "tag_en": "Biathlon / Alpine Network",
        "highlight_descrizione_visiva_de": "Start und Durchfahrt innerhalb des Biathlonzentrums Obertilliach. Rechts sind deutlich die Schießstände und weißen Ziele des Schießplatzes, die Flaggen der Partner und Sponsoren sowie die wichtigsten Serviceeinrichtungen des Stadions mit den imposanten schneebedeckten Bergen im Hintergrund zu sehen.",
        "highlight_descrizione_visiva_en": "Start and passage within the Obertilliach Biathlon Centre stadium. Clearly visible on the right are the shooting lanes and white targets of the range, the flags of partners and sponsors, and the main service facilities of the stadium with the imposing snow-capped mountains in the background.",
        "perche_tenerlo_de": "Stellt die erstklassige Sportinfrastruktur der Loipe vor und kennzeichnet die Strecke sofort als internationale Trainingsstätte und neuralgischen Knotenpunkt des alpinen Loipennetzes.",
        "perche_tenerlo_en": "Introduces the trail's excellent sports infrastructure, immediately characterizing it as an international training facility and a central hub of the alpine trail network."
      },
      {
        "segment_id": "L10-02",
        "start_sec": 10,
        "end_sec": 13,
        "duration_sec": 3,
        "label": "Snowfarming & Innevamento (Hotspot)",
        "tag": "Neve / Infrastruttura",
        "highlight_descrizione_visiva": "HOTSPOT TRIGGER a secondo 10: In questa sezione dello stadio del Biathlon si trova la zona deputata allo snowfarming per lo stoccaggio estivo e la conservazione programmata della neve. Legenda esplicativa: garantisce l'apertura anticipata all'8 dicembre con standard eccellenti.",
        "perche_tenerlo": "Sottolinea la tecnologia d'avanguardia impiegata per garantire la qualità assoluta del manto nevoso fin dai primi di dicembre, indipendentemente dalle precipitazioni naturali.",
        "confidenza_1_5": 5,
        "label_it": "Snowfarming & Innevamento (Hotspot)",
        "tag_it": "Neve / Infrastruttura",
        "highlight_descrizione_visiva_it": "HOTSPOT TRIGGER a secondo 10: In questa sezione dello stadio del Biathlon si trova la zona deputata allo snowfarming per lo stoccaggio estivo e la conservazione programmata della neve. Legenda esplicativa: garantisce l'apertura anticipata all'8 dicembre con standard eccellenti.",
        "perche_tenerlo_it": "Sottolinea la tecnologia d'avanguardia impiegata per garantire la qualità assoluta del manto nevoso fin dai primi di dicembre, indipendentemente dalle precipitazioni naturali.",
        "label_de": "Snowfarming & Beschneiung (Hotspot)",
        "label_en": "Snowfarming & Snowmaking (Hotspot)",
        "tag_de": "Schnee / Infrastruktur",
        "tag_en": "Snow / Infrastructure",
        "highlight_descrizione_visiva_de": "HOTSPOT-AUSLÖSER bei Sekunde 10: In diesem Bereich des Biathlonzentrums befindet sich die Snowfarming-Zone für die Sommerlagerung und gezielte Konservierung des Schnees. Erläuterung: Dies gewährleistet eine frühzeitige Eröffnung am 8. Dezember mit exzellenten Standards.",
        "highlight_descrizione_visiva_en": "HOTSPOT TRIGGER at second 10: This section of the Biathlon Centre is dedicated to snowfarming for summer storage and planned snow preservation. Explanation: This ensures an early opening on December 8th with excellent standards.",
        "perche_tenerlo_de": "Betont die innovative Technologie, die eingesetzt wird, um die absolute Qualität der Schneedecke bereits Anfang Dezember zu gewährleisten, unabhängig von natürlichen Niederschlägen.",
        "perche_tenerlo_en": "Highlights the cutting-edge technology used to guarantee the absolute quality of the snow cover from early December, regardless of natural precipitation."
      },
      {
        "segment_id": "L10-03",
        "start_sec": 360,
        "end_sec": 400,
        "duration_sec": 40,
        "label": "Apertura della Valle (Gailrunde)",
        "tag": "Confine / Rete paesaggistica",
        "highlight_descrizione_visiva": "Il tracciato percorre l'ampio e soleggiato fondovalle pianeggiante lungo la Gailrunde. La visuale a 360 gradi mostra la straordinaria apertura paesaggistica della valle del Gail, incorniciata dalle vette delle Alpi Carniche che segnano il confine naturale transfrontaliero tra Austria e Italia.",
        "perche_tenerlo": "Mostra in modo suggestivo l'apertura paesaggistica della valle e il contesto transfrontaliero della pista, offrendo una sensazione di immensità e integrazione naturale ideale per promuovere la rete sciistica.",
        "confidenza_1_5": 5,
        "label_it": "Apertura della Valle (Gailrunde)",
        "tag_it": "Confine / Rete paesaggistica",
        "highlight_descrizione_visiva_it": "Il tracciato percorre l'ampio e soleggiato fondovalle pianeggiante lungo la Gailrunde. La visuale a 360 gradi mostra la straordinaria apertura paesaggistica della valle del Gail, incorniciata dalle vette delle Alpi Carniche che segnano il confine naturale transfrontaliero tra Austria e Italia.",
        "perche_tenerlo_it": "Mostra in modo suggestivo l'apertura paesaggistica della valle e il contesto transfrontaliero della pista, offrendo una sensazione di immensità e integrazione naturale ideale per promuovere la rete sciistica.",
        "label_de": "Talöffnung (Gailrunde)",
        "label_en": "Valley Opening (Gailrunde)",
        "tag_de": "Grenze / Landschaftsnetz",
        "tag_en": "Border / Scenic Network",
        "highlight_descrizione_visiva_de": "Die Loipe verläuft durch das weite und sonnige, flache Tal entlang der Gailrunde. Die 360-Grad-Ansicht zeigt die außergewöhnliche landschaftliche Weite des Gailtales, umrahmt von den Gipfeln der Karnischen Alpen, die die natürliche grenzüberschreitende Grenze zwischen Österreich und Italien markieren.",
        "highlight_descrizione_visiva_en": "The trail runs through the wide and sunny flat valley floor along the Gailrunde. The 360-degree view reveals the extraordinary scenic openness of the Gail Valley, framed by the peaks of the Carnic Alps which mark the natural cross-border frontier between Austria and Italy.",
        "perche_tenerlo_de": "Zeigt eindrucksvoll die landschaftliche Weite des Tales und den grenzüberschreitenden Kontext der Loipe, was ein Gefühl von Weite und natürlicher Integration vermittelt – ideal zur Förderung des Skigebiets.",
        "perche_tenerlo_en": "Suggestively showcases the scenic openness of the valley and the cross-border context of the trail, offering a sense of immensity and natural integration ideal for promoting the ski network."
      },
      {
        "segment_id": "L10-04",
        "start_sec": 180,
        "end_sec": 195,
        "duration_sec": 15,
        "label": "Ingresso Leitertalrunde - Segnaletica",
        "tag": "Biathlon / Rete alpina",
        "highlight_descrizione_visiva": "Ingresso sul tracciato Leitertalrunde. Si nota la chiara segnaletica verticale Dolomiti NordicSki che indica la direzione, le pendenze e la difficoltà del percorso.",
        "perche_tenerlo": "Mostra l'eccellente orientamento, l'infrastruttura di segnaletica chiara e la sicurezza per lo sciatore lungo l'intera rete alpina.",
        "confidenza_1_5": 5,
        "label_it": "Ingresso Leitertalrunde - Segnaletica",
        "tag_it": "Biathlon / Rete alpina",
        "highlight_descrizione_visiva_it": "Ingresso sul tracciato Leitertalrunde. Si nota la chiara segnaletica verticale Dolomiti NordicSki che indica la direzione, le pendenze e la difficoltà del percorso.",
        "perche_tenerlo_it": "Mostra l'eccellente orientamento, l'infrastruttura di segnaletica chiara e la sicurezza per lo sciatore lungo l'intera rete alpina.",
        "label_de": "Einstieg Leitertalrunde - Beschilderung",
        "label_en": "Leitertalrunde Entrance - Signage",
        "tag_de": "Biathlon / Alpenweites Netz",
        "tag_en": "Biathlon / Alpine Network",
        "highlight_descrizione_visiva_de": "Einstieg in die Leitertalrunde. Die klare vertikale Dolomiti NordicSki Beschilderung, die Richtung, Steigung und Schwierigkeitsgrad der Strecke anzeigt, ist gut sichtbar.",
        "highlight_descrizione_visiva_en": "Entrance to the Leitertalrunde trail. The clear vertical Dolomiti NordicSki signage is visible, indicating direction, gradients, and difficulty of the route.",
        "perche_tenerlo_de": "Zeigt die exzellente Orientierung, die klare Beschilderungsinfrastruktur und die Sicherheit für den Skifahrer entlang des gesamten alpinen Loipennetzes.",
        "perche_tenerlo_en": "Showcases the excellent orientation, clear signage infrastructure, and safety for skiers along the entire alpine network."
      },
      {
        "segment_id": "L10-05",
        "start_sec": 300,
        "end_sec": 315,
        "duration_sec": 15,
        "label": "Ingresso Gailrunde - Segnaletica",
        "tag": "Confine / Rete paesaggistica",
        "highlight_descrizione_visiva": "Punto di innesto con la pista Gailrunde. La segnaletica indica i raccordi della valle del Gail e i rispettivi chilometraggi.",
        "perche_tenerlo": "Evidenzia la capillarità, il collegamento integrato e l'accessibilità tra le diverse piste nell'area di Obertilliach.",
        "confidenza_1_5": 5,
        "label_it": "Ingresso Gailrunde - Segnaletica",
        "tag_it": "Confine / Rete paesaggistica",
        "highlight_descrizione_visiva_it": "Punto di innesto con la pista Gailrunde. La segnaletica indica i raccordi della valle del Gail e i rispettivi chilometraggi.",
        "perche_tenerlo_it": "Evidenzia la capillarità, il collegamento integrato e l'accessibilità tra le diverse piste nell'area di Obertilliach.",
        "label_de": "Einstieg Gailrunde - Beschilderung",
        "label_en": "Gailrunde Entrance - Signage",
        "tag_de": "Grenze / Landschaftsnetz",
        "tag_en": "Border / Scenic Network",
        "highlight_descrizione_visiva_de": "Verbindungspunkt mit der Gailrunde Loipe. Die Beschilderung weist auf die Verbindungen im Gailtal und die entsprechenden Kilometrierungen hin.",
        "highlight_descrizione_visiva_en": "Connection point with the Gailrunde trail. The signage indicates the connections within the Gail Valley and their respective distances.",
        "perche_tenerlo_de": "Betont die Dichte, die integrierte Anbindung und die Zugänglichkeit zwischen den verschiedenen Loipen im Bereich Obertilliach.",
        "perche_tenerlo_en": "Highlights the comprehensive nature, integrated connection, and accessibility between the various trails in the Obertilliach area."
      }
    ],
    "name_it": "Osttirol / Obertilliach",
    "name_de": "Osttirol / Obertilliach",
    "name_en": "Osttirol / Obertilliach",
    "subName_it": "Stadio del Biathlon",
    "subName_de": "Biathlonzentrum",
    "subName_en": "Biathlon Centre",
    "description_it": "Segmentazione narrativa del footage accelerato 6x delle piste Leitertalrunde e Gailrunde, registrato a partire dallo stadio del Biathlon. Eccellenza tecnica e innevamento garantito dall'8 dicembre con moderna tecnologia di snowfarming.",
    "description_de": "Narrative Segmentierung des 6-fach beschleunigten Filmmaterials der Leitertalrunde und Gailrunde Loipen, aufgenommen vom Biathlonzentrum aus. Technische Exzellenz und Schneesicherheit ab dem 8. Dezember dank modernster Snowfarming-Technologie.",
    "description_en": "Narrative segmentation of 6x accelerated footage of the Leitertalrunde and Gailrunde trails, recorded from the Biathlon Centre. Technical excellence and guaranteed snow from December 8th thanks to modern snowfarming technology.",
    "pisteText_it": "Leitertalrunde e Gailrunde",
    "pisteText_de": "Loipen Leitertalrunde und Gailrunde",
    "pisteText_en": "Leitertalrunde and Gailrunde Trails",
    "openingGuarantee_it": "Stagione invernale e sciabilità ottimale garantite a partire dall'8 dicembre grazie anche alle moderne riserve di snowfarming ad Obertilliach.",
    "openingGuarantee_de": "Optimale Wintersaison und Langlaufbedingungen sind ab dem 8. Dezember garantiert, auch dank der modernen Snowfarming-Reserven in Obertilliach.",
    "openingGuarantee_en": "Optimal winter season and excellent skiing conditions are guaranteed from December 8th, thanks to the modern snowfarming reserves in Obertilliach.",
    "scenicDetails_it": "Vallata incontaminata circondata dalle Alpi Carniche, con tracciati tecnici di livello mondiale.",
    "scenicDetails_de": "Unberührtes Tal, umgeben von den Karnischen Alpen, mit Weltklasse-Loipen.",
    "scenicDetails_en": "Pristine valley surrounded by the Carnic Alps, featuring world-class technical trails.",
    "gpxUrls": [
      "https://www.dolomititenero.it/gpx/osttirol-obertilliach.gpx"
    ]
  },
  {
    "id": "toblach-nordic-arena",
    "prefix": "L01",
    "name": "3 Zinnen Dolomiten – Toblach / Nordic Arena",
    "subName": "Nordic Arena → Lago di Dobbiaco → Lago di Landro → Cimabanche",
    "videoId": "chhDt2ZpJKs",
    "durationText": "06:19 (378s)",
    "videoTitle": "DolimitiNordicSki Toblach Nordic Arena bis Gemärk Höhlensteintal",
    "description": "Mappatura e segmentazione narrativa della celebre pista di collegamento tra Dobbiaco e Cimabanche. Attraversa i laghi alpini di Dobbiaco e Landro e si addentra nei parchi naturali con viste uniche sulle Tre Cime di Lavaredo.",
    "pisteText": "Nordic Arena - Lago di Dobbiaco - Lago di Landro - Cimabanche",
    "openingGuarantee": "Garanzia apertura dall'8 dicembre. Accesso diretto con treno dalla Val Pusteria, parcheggio alla Nordic Arena. Stesso tracciato ciclabile in estate lungo l'ex ferrovia.",
    "scenicDetails": "Dalla Nordic Arena di Dobbiaco, tra il Lago di Dobbiaco e il Lago di Landro, fino a Cimabanche con vista sulle Tre Cime di Lavaredo. Attraversa i Parchi Naturali Tre Cime e Fanes-Sennes-Braies. Patrimonio UNESCO Dolomiti.",
    "workNotes": "Rilevata la sequenza geografica ottimale dei 6 fili narrativi della ditta. Inseriti 5 hotspot strategici a 360° per coprire i punti di interesse culturali e ambientali.",
    "isPlaceholder": false,
    "hotspots": [
      {
        "id": "H01-01",
        "name": "Grand Hotel Toblach & Stazione – Mobilità sostenibile",
        "trigger_sec": 5,
        "panoee_url": "https://tour.panoee.net/69ef35551f0f6b7c7468f0bb",
        "name_it": "Grand Hotel Toblach & Stazione – Mobilità sostenibile",
        "name_de": "Grand Hotel Toblach & Bahnhof – Nachhaltige Mobilität",
        "name_en": "Grand Hotel Toblach & Station – Sustainable Mobility"
      },
      {
        "id": "H01-02",
        "name": "Lago di Dobbiaco 360°",
        "trigger_sec": 45,
        "panoee_url": "https://tour.panoee.net/69ef35551f0f6b7c7468f0bb",
        "name_it": "Lago di Dobbiaco 360°",
        "name_de": "Toblacher See 360°",
        "name_en": "Lake Dobbiaco 360°"
      },
      {
        "id": "H01-03",
        "name": "Lago di Landro 360°",
        "trigger_sec": 210,
        "panoee_url": "https://tour.panoee.net/69ef35551f0f6b7c7468f0bb",
        "name_it": "Lago di Landro 360°",
        "name_de": "Dürrensee 360°",
        "name_en": "Lake Landro 360°"
      },
      {
        "id": "H01-04",
        "name": "Vista Tre Cime di Lavaredo",
        "trigger_sec": 255,
        "panoee_url": "https://tour.panoee.net/69ef35551f0f6b7c7468f0bb",
        "name_it": "Vista Tre Cime di Lavaredo",
        "name_de": "Aussicht Drei Zinnen",
        "name_en": "View of Tre Cime di Lavaredo"
      },
      {
        "id": "H01-05",
        "name": "Cimabanche – Confine Veneto / Parco Naturale",
        "trigger_sec": 365,
        "panoee_url": "https://tour.panoee.net/69ef35551f0f6b7c7468f0bb",
        "name_it": "Cimabanche – Confine Veneto / Parco Naturale",
        "name_de": "Cimabanche – Grenze Venetien / Naturpark",
        "name_en": "Cimabanche – Veneto Border / Nature Park"
      }
    ],
    "segments": [
      {
        "segment_id": "L01-01",
        "start_sec": 35,
        "end_sec": 65,
        "duration_sec": 30,
        "label": "Lago di Dobbiaco - Conca Iniziale",
        "tag": "Paesaggio lacustre",
        "highlight_descrizione_visiva": "La pista scorre a ridosso delle rive innevate del Lago di Dobbiaco (Toblacher See). Lo specchio d'acqua ghiacciato si apre sulla destra, circondato dai boschi e sormontato dalle imponenti pareti rocciose circostanti che si riflettono nel fondovalle.",
        "perche_tenerlo": "Fornisce la prima grande transizione paesaggistica fuori dall'arena sportiva, mostrando la perfetta fusione tra tracciato sciistico e bellezze naturali acquatiche.",
        "confidenza_1_5": 5,
        "label_it": "Lago di Dobbiaco - Conca Iniziale",
        "tag_it": "Paesaggio lacustre",
        "highlight_descrizione_visiva_it": "La pista scorre a ridosso delle rive innevate del Lago di Dobbiaco (Toblacher See). Lo specchio d'acqua ghiacciato si apre sulla destra, circondato dai boschi e sormontato dalle imponenti pareti rocciose circostanti che si riflettono nel fondovalle.",
        "perche_tenerlo_it": "Fornisce la prima grande transizione paesaggistica fuori dall'arena sportiva, mostrando la perfetta fusione tra tracciato sciistico e bellezze naturali acquatiche.",
        "label_de": "Toblacher See - Anfangskessel",
        "label_en": "Lake Dobbiaco - Initial Basin",
        "tag_de": "Seenlandschaft",
        "tag_en": "Lake Landscape",
        "highlight_descrizione_visiva_de": "Die Loipe verläuft entlang der verschneiten Ufer des Toblacher Sees. Die gefrorene Wasserfläche öffnet sich auf der rechten Seite, umgeben von Wäldern und überragt von den imposanten Felswänden, die sich im Talboden spiegeln.",
        "highlight_descrizione_visiva_en": "The trail runs along the snowy shores of Lake Dobbiaco. The frozen body of water opens up on the right, surrounded by forests and overlooked by imposing rock faces that reflect in the valley bottom.",
        "perche_tenerlo_de": "Dieser Abschnitt bietet den ersten großen landschaftlichen Übergang außerhalb der Sportarena und zeigt die perfekte Verschmelzung von Langlaufloipe und aquatischen Naturschönheiten.",
        "perche_tenerlo_en": "It provides the first major scenic transition outside the sports arena, showcasing the perfect fusion between the ski trail and aquatic natural beauty."
      },
      {
        "segment_id": "L01-02",
        "start_sec": 85,
        "end_sec": 115,
        "duration_sec": 30,
        "label": "Tracciato della Ex-Ferrovia delle Dolomiti",
        "tag": "Infrastruttura e Sostenibilità",
        "highlight_descrizione_visiva": "La pista procede rettilinea, ampia e pianeggiante su un sedime chiaramente artificiale, tipico della vecchia linea ferroviaria dismessa. Si notano i raccordi regolari e la sede larga che d'estate funge da pista ciclabile d'eccellenza.",
        "perche_tenerlo": "Valorizza la doppia stagionalità dell'infrastruttura (ciclabile estiva / pista fondo invernale), un esempio straordinario di riconversione ecosostenibile del territorio.",
        "confidenza_1_5": 5,
        "label_it": "Tracciato della Ex-Ferrovia delle Dolomiti",
        "tag_it": "Infrastruttura e Sostenibilità",
        "highlight_descrizione_visiva_it": "La pista procede rettilinea, ampia e pianeggiante su un sedime chiaramente artificiale, tipico della vecchia linea ferroviaria dismessa. Si notano i raccordi regolari e la sede larga che d'estate funge da pista ciclabile d'eccellenza.",
        "perche_tenerlo_it": "Valorizza la doppia stagionalità dell'infrastruttura (ciclabile estiva / pista fondo invernale), un esempio straordinario di riconversione ecosostenibile del territorio.",
        "label_de": "Strecke der ehemaligen Dolomitenbahn",
        "label_en": "Former Dolomite Railway Track",
        "tag_de": "Infrastruktur und Nachhaltigkeit",
        "tag_en": "Infrastructure and Sustainability",
        "highlight_descrizione_visiva_de": "Die Loipe verläuft geradlinig, breit und flach auf einem deutlich künstlich angelegten Bahndamm, typisch für die alte stillgelegte Eisenbahnstrecke. Man erkennt die regelmäßigen Anschlüsse und die breite Trasse, die im Sommer als hervorragender Radweg dient.",
        "highlight_descrizione_visiva_en": "The trail proceeds straight, wide, and flat on a clearly artificial embankment, typical of the old disused railway line. Regular connections and the wide path, which serves as an excellent cycling route in summer, are noticeable.",
        "perche_tenerlo_de": "Dieser Abschnitt unterstreicht die doppelte Saisonalität der Infrastruktur (Sommerradweg / Winterlanglaufloipe), ein außergewöhnliches Beispiel für die umweltfreundliche Umnutzung des Gebiets.",
        "perche_tenerlo_en": "It highlights the dual seasonality of the infrastructure (summer cycling path / winter cross-country ski trail), an extraordinary example of eco-sustainable land conversion."
      },
      {
        "segment_id": "L01-03",
        "start_sec": 245,
        "end_sec": 275,
        "duration_sec": 30,
        "label": "Punto Panoramico Tre Cime di Lavaredo",
        "tag": "Patrimonio UNESCO",
        "highlight_descrizione_visiva": "All'improvviso, la valle di Landro si apre lateralmente rivelando in lontananza la celebre silhouette nord delle Tre Cime di Lavaredo, incorniciate dalle nuvole e dalle maestose cime dolomitiche circostanti.",
        "perche_tenerlo": "Si tratta dell'inquadratura più celebre, iconica e dal valore promozionale inestimabile di tutta la rete Dolomiti NordicSki.",
        "confidenza_1_5": 5,
        "label_it": "Punto Panoramico Tre Cime di Lavaredo",
        "tag_it": "Patrimonio UNESCO",
        "highlight_descrizione_visiva_it": "All'improvviso, la valle di Landro si apre lateralmente rivelando in lontananza la celebre silhouette nord delle Tre Cime di Lavaredo, incorniciate dalle nuvole e dalle maestose cime dolomitiche circostanti.",
        "perche_tenerlo_it": "Si tratta dell'inquadratura più celebre, iconica e dal valore promozionale inestimabile di tutta la rete Dolomiti NordicSki.",
        "label_de": "Aussichtspunkt Drei Zinnen",
        "label_en": "Panoramic Viewpoint Tre Cime di Lavaredo",
        "tag_de": "UNESCO Welterbe",
        "tag_en": "UNESCO World Heritage",
        "highlight_descrizione_visiva_de": "Plötzlich öffnet sich das Höhlensteintal seitlich und enthüllt in der Ferne die berühmte Nordsilhouette der Drei Zinnen, umrahmt von Wolken und den majestätischen umliegenden Dolomitengipfeln.",
        "highlight_descrizione_visiva_en": "Suddenly, the Landro Valley opens up laterally, revealing in the distance the famous northern silhouette of the Tre Cime di Lavaredo, framed by clouds and the majestic surrounding Dolomite peaks.",
        "perche_tenerlo_de": "Dies ist die berühmteste, ikonischste und von unschätzbarem Werbewerteste Aufnahme des gesamten Dolomiti NordicSki Netzwerks.",
        "perche_tenerlo_en": "This is the most famous, iconic, and invaluable promotional shot of the entire Dolomiti NordicSki network."
      },
      {
        "segment_id": "L01-04",
        "start_sec": 195,
        "end_sec": 225,
        "duration_sec": 30,
        "label": "Lago di Landro - Lo Specchio del Cristallo",
        "tag": "Paesaggio montano",
        "highlight_descrizione_visiva": "La telecamera transita lungo la piana ghiacciata del Lago di Landro (Dürrensee). Sullo sfondo si erge imponente il Gruppo del Cristallo, ricoperto di ghiaccio e neve, che domina il panorama a sud.",
        "perche_tenerlo": "Rappresenta il secondo grande corpo idrico del percorso, caratterizzato da un ambiente selvaggio e montano decisamente più aspro rispetto al Lago di Dobbiaco.",
        "confidenza_1_5": 5,
        "label_it": "Lago di Landro - Lo Specchio del Cristallo",
        "tag_it": "Paesaggio montano",
        "highlight_descrizione_visiva_it": "La telecamera transita lungo la piana ghiacciata del Lago di Landro (Dürrensee). Sullo sfondo si erge imponente il Gruppo del Cristallo, ricoperto di ghiaccio e neve, che domina il panorama a sud.",
        "perche_tenerlo_it": "Rappresenta il secondo grande corpo idrico del percorso, caratterizzato da un ambiente selvaggio e montano decisamente più aspro rispetto al Lago di Dobbiaco.",
        "label_de": "Dürrensee - Spiegel des Cristallo",
        "label_en": "Lake Landro - Mirror of Cristallo",
        "tag_de": "Berglandschaft",
        "tag_en": "Mountain Landscape",
        "highlight_descrizione_visiva_de": "Die Kamera fährt entlang der gefrorenen Ebene des Dürrensees. Im Hintergrund erhebt sich imposant die von Eis und Schnee bedeckte Cristallo-Gruppe, die das Panorama im Süden beherrscht.",
        "highlight_descrizione_visiva_en": "The camera passes along the frozen plain of Lake Landro (Dürrensee). In the background, the imposing Cristallo Group, covered in ice and snow, dominates the southern panorama.",
        "perche_tenerlo_de": "Dieser Abschnitt repräsentiert das zweite große Gewässer der Strecke, das sich durch eine deutlich rauere, wildere Berglandschaft auszeichnet als der Toblacher See.",
        "perche_tenerlo_en": "It represents the second major body of water along the route, characterized by a wilder and considerably harsher mountain environment compared to Lake Dobbiaco."
      },
      {
        "segment_id": "L01-05",
        "start_sec": null,
        "end_sec": null,
        "duration_sec": 0,
        "label": "Resti Storici del Forte e Trincee di Landro",
        "tag": "Cultura e Storia",
        "highlight_descrizione_visiva": "Nessun elemento bellico visibile. A causa della spessa coltre nevosa invernale e della prospettiva POV focalizzata sulla pista da fondo, i ruderi del Forte di Landro e le fortificazioni della Prima Guerra Mondiale rimangono coperti o esterni all'inquadratura.",
        "perche_tenerlo": "Dichiarazione onesta e accurata della mancata visibilità degli elementi storici a causa delle condizioni invernali e dell'angolazione POV della telecamera.",
        "confidenza_1_5": 5,
        "label_it": "Resti Storici del Forte e Trincee di Landro",
        "tag_it": "Cultura e Storia",
        "highlight_descrizione_visiva_it": "Nessun elemento bellico visibile. A causa della spessa coltre nevosa invernale e della prospettiva POV focalizzata sulla pista da fondo, i ruderi del Forte di Landro e le fortificazioni della Prima Guerra Mondiale rimangono coperti o esterni all'inquadratura.",
        "perche_tenerlo_it": "Dichiarazione onesta e accurata della mancata visibilità degli elementi storici a causa delle condizioni invernali e dell'angolazione POV della telecamera.",
        "label_de": "Historische Überreste des Forts und der Schützengräben von Landro",
        "label_en": "Historical Remains of Landro Fort and Trenches",
        "tag_de": "Kultur und Geschichte",
        "tag_en": "Culture and History",
        "highlight_descrizione_visiva_de": "Keine militärischen Elemente sichtbar. Aufgrund der dicken winterlichen Schneedecke und der POV-Perspektive, die sich auf die Langlaufloipe konzentriert, bleiben die Ruinen des Fort Landro und die Befestigungsanlagen des Ersten Weltkriegs verdeckt oder außerhalb des Blickfeldes.",
        "highlight_descrizione_visiva_en": "No visible military elements. Due to the thick winter snow cover and the POV perspective focused on the cross-country ski trail, the ruins of Landro Fort and the World War I fortifications remain covered or outside the frame.",
        "perche_tenerlo_de": "Ehrliche und präzise Darstellung der mangelnden Sichtbarkeit der historischen Elemente aufgrund der winterlichen Bedingungen und des POV-Kamerawinkels.",
        "perche_tenerlo_en": "Honest and accurate statement regarding the lack of visibility of historical elements due to winter conditions and the camera's POV angle."
      },
      {
        "segment_id": "L01-06",
        "start_sec": 135,
        "end_sec": 165,
        "duration_sec": 30,
        "label": "Ingresso nei Parchi Naturali Protetti",
        "tag": "Ambiente Protetto",
        "highlight_descrizione_visiva": "La pista si restringe leggermente addentrandosi in un fitto bosco incontaminato, segnalato da tabelloni informativi in legno. Ci troviamo all'interno del Parco Naturale Tre Cime e Fanes-Sennes-Braies.",
        "perche_tenerlo": "Sottolinea l'elevato valore ecologico ed ambientale della pista, che si snoda attraverso aree protette sottoposte a rigorosa tutela paesaggistica.",
        "confidenza_1_5": 4,
        "label_it": "Ingresso nei Parchi Naturali Protetti",
        "tag_it": "Ambiente Protetto",
        "highlight_descrizione_visiva_it": "La pista si restringe leggermente addentrandosi in un fitto bosco incontaminato, segnalato da tabelloni informativi in legno. Ci troviamo all'interno del Parco Naturale Tre Cime e Fanes-Sennes-Braies.",
        "perche_tenerlo_it": "Sottolinea l'elevato valore ecologico ed ambientale della pista, che si snoda attraverso aree protette sottoposte a rigorosa tutela paesaggistica.",
        "label_de": "Eingang zu den geschützten Naturparks",
        "label_en": "Entrance to Protected Nature Parks",
        "tag_de": "Geschützte Umwelt",
        "tag_en": "Protected Environment",
        "highlight_descrizione_visiva_de": "Die Loipe verengt sich leicht und führt in einen dichten, unberührten Wald, der durch hölzerne Informationstafeln gekennzeichnet ist. Wir befinden uns innerhalb des Naturparks Drei Zinnen und Fanes-Sennes-Prags.",
        "highlight_descrizione_visiva_en": "The trail narrows slightly, entering a dense, untouched forest, marked by wooden information boards. We are inside the Three Peaks and Fanes-Sennes-Braies Nature Park.",
        "perche_tenerlo_de": "Dieser Abschnitt unterstreicht den hohen ökologischen und umweltrelevanten Wert der Loipe, die sich durch streng geschützte Landschaftsgebiete schlängelt.",
        "perche_tenerlo_en": "It emphasizes the high ecological and environmental value of the trail, which winds through protected areas subject to strict landscape conservation."
      },
      {
        "segment_id": "L01-07",
        "start_sec": 260,
        "end_sec": 290,
        "duration_sec": 30,
        "label": "Sguardo Finale verso il Monte Cristallo e le Tre Cime",
        "tag": "Momento Apice",
        "highlight_descrizione_visiva": "Inquadratura mozzafiato con vista grandangolare sul massiccio del Cristallo e lo squarcio laterale verso le Tre Cime. Il sole illumina la neve fresca tracciata perfettamente dai gatti delle nevi.",
        "perche_tenerlo": "Costituisce il culmine estetico dell'intero itinerario, perfetto per essere utilizzato as immagine di copertina e simbolo dell'esperienza sciistica E-DNS.",
        "confidenza_1_5": 5,
        "label_it": "Sguardo Finale verso il Monte Cristallo e le Tre Cime",
        "tag_it": "Momento Apice",
        "highlight_descrizione_visiva_it": "Inquadratura mozzafiato con vista grandangolare sul massiccio del Cristallo e lo squarcio laterale verso le Tre Cime. Il sole illumina la neve fresca tracciata perfettamente dai gatti delle nevi.",
        "perche_tenerlo_it": "Costituisce il culmine estetico dell'intero itinerario, perfetto per essere utilizzato as immagine di copertina e simbolo dell'esperienza sciistica E-DNS.",
        "label_de": "Finaler Blick auf den Monte Cristallo und die Drei Zinnen",
        "label_en": "Final View towards Monte Cristallo and the Tre Cime",
        "tag_de": "Höhepunkt",
        "tag_en": "Climax Moment",
        "highlight_descrizione_visiva_de": "Atemberaubende Weitwinkelaufnahme mit Blick auf das Cristallo-Massiv und den seitlichen Durchbruch zu den Drei Zinnen. Die Sonne beleuchtet den perfekt von den Pistenraupen präparierten Neuschnee.",
        "highlight_descrizione_visiva_en": "Breathtaking wide-angle shot with a view of the Cristallo massif and a lateral glimpse towards the Tre Cime. The sun illuminates the fresh snow, perfectly groomed by the snowcats.",
        "perche_tenerlo_de": "Dies stellt den ästhetischen Höhepunkt der gesamten Route dar, perfekt geeignet als Titelbild und Symbol des E-DNS Skierlebnisses.",
        "perche_tenerlo_en": "It constitutes the aesthetic climax of the entire itinerary, perfect for use as a cover image and symbol of the E-DNS skiing experience."
      }
    ],
    "name_it": "3 Zinnen Dolomiten – Toblach / Nordic Arena",
    "name_de": "3 Zinnen Dolomiten – Toblach / Nordic Arena",
    "name_en": "3 Zinnen Dolomiten – Toblach / Nordic Arena",
    "description_it": "Mappatura e segmentazione narrativa della celebre pista di collegamento tra Dobbiaco e Cimabanche. Attraversa i laghi alpini di Dobbiaco e Landro e si addentra nei parchi naturali con viste uniche sulle Tre Cime di Lavaredo.",
    "description_de": "Detaillierte Beschreibung und narrative Segmentierung der bekannten Verbindungsloipe zwischen Toblach und Cimabanche. Sie führt vorbei an den Bergseen Toblacher See und Dürrensee und taucht ein in Naturparks mit einzigartigen Ausblicken auf die Drei Zinnen.",
    "description_en": "Narrative mapping and segmentation of the renowned connecting trail between Dobbiaco and Cimabanche. It passes by Lake Dobbiaco and Lake Landro, delving into natural parks with unique views of the Tre Cime di Lavaredo.",
    "subName_de": "Nordic Arena → Toblacher See → Dürrensee → Cimabanche",
    "subName_en": "Nordic Arena → Lake Dobbiaco → Lake Landro → Cimabanche",
    "pisteText_de": "Nordic Arena - Toblacher See - Dürrensee - Cimabanche",
    "pisteText_en": "Nordic Arena - Lake Dobbiaco - Lake Landro - Cimabanche",
    "openingGuarantee_de": "Öffnungsgarantie ab 8. Dezember. Direkter Zugang mit dem Zug aus dem Pustertal, Parkplätze an der Nordic Arena. Im Sommer dient die Strecke entlang der ehemaligen Eisenbahnlinie als Radweg.",
    "openingGuarantee_en": "Opening guaranteed from December 8th. Direct access by train from Val Pusteria, parking at the Nordic Arena. The same route serves as a cycling path in summer along the former railway line.",
    "scenicDetails_de": "Von der Nordic Arena in Toblach, zwischen dem Toblacher See und dem Dürrensee, bis nach Cimabanche mit Blick auf die Drei Zinnen. Die Loipe führt durch die Naturparks Drei Zinnen und Fanes-Sennes-Prags – UNESCO Welterbe Dolomiten.",
    "scenicDetails_en": "From the Nordic Arena in Dobbiaco, between Lake Dobbiaco and Lake Landro, all the way to Cimabanche with views of the Tre Cime di Lavaredo. It crosses the Three Peaks and Fanes-Sennes-Braies Nature Parks. UNESCO World Heritage Dolomites.",
    "gpxUrls": [
      "https://www.dolomititenero.it/gpx/toblach-nordic-arena.gpx"
    ]
  },
  {
    "id": "braies-plaetzwiese",
    "prefix": "L02",
    "name": "3 Zinnen Dolomiten – Prags / Plätzwiese-Braies",
    "subName": "Höhenloipe – Altopiano di Plätzwiese",
    "videoId": "o1Rd6m48s_k",
    "durationText": "04:21 (261s)",
    "videoTitle": "DolimitiNordicSki Prags   Plätzwiese",
    "description": "Mappatura e segmentazione narrativa della pista Höhenloipe sull'Altopiano di Plätzwiese a Braies. Un tracciato ad alta quota nel Parco Naturale Fanes-Sennes-Braies con viste spettacolari sulle vette dolomitiche patrimonio UNESCO.",
    "pisteText": "Höhenloipe – Altopiano di Plätzwiese",
    "openingGuarantee": "Pista d'alta quota con innevamento naturale garantito. Accesso da Braies/Prags con navetta o a piedi dall'altopiano. La Höhenloipe è tra le piste panoramiche più spettacolari della rete DNS.",
    "scenicDetails": "Altopiano di Plätzwiese nel Parco Fanes Sennes Braies, con vista aperta sulle Dolomiti patrimonio UNESCO. Terra della leggenda di Fanes. La Höhenloipe percorre l'altopiano ad alta quota con panorami a 360° sulle catene dolomitiche.",
    "workNotes": "Mappatura completata dei 7 fili narrativi di Dolomiti NordicSki. Configurato l'hotspot virtuale di rimando al Lago di Braies dal punto di partenza e i 3 hotspot panoramici e geologici dell'altopiano.",
    "isPlaceholder": false,
    "hotspots": [
      {
        "id": "H02-01",
        "name": "Lago di Braies 360° – Punto di partenza altopiano",
        "trigger_sec": 5,
        "panoee_url": "https://tour.panoee.net/69ef35551f0f6b7c7468f0bb",
        "name_it": "Lago di Braies 360° – Punto di partenza altopiano",
        "name_de": "Lago di Braies 360° – Ausgangspunkt Hochplateau",
        "name_en": "Lago di Braies 360° – High Plateau Starting Point"
      },
      {
        "id": "H02-02",
        "name": "Höhenloipe – Vista panoramica altopiano",
        "trigger_sec": 125,
        "panoee_url": "https://tour.panoee.net/69ef35551f0f6b7c7468f0bb",
        "name_it": "Höhenloipe – Vista panoramica altopiano",
        "name_de": "Höhenloipe – Panoramablick Hochplateau",
        "name_en": "Höhenloipe – Panoramic View High Plateau"
      },
      {
        "id": "H02-03",
        "name": "Geologia Dolomiti UNESCO",
        "trigger_sec": 25,
        "panoee_url": "https://tour.panoee.net/69ef35551f0f6b7c7468f0bb",
        "name_it": "Geologia Dolomiti UNESCO",
        "name_de": "Geologie der UNESCO Dolomiten",
        "name_en": "Geology of the UNESCO Dolomites"
      },
      {
        "id": "H02-04",
        "name": "Leggenda di Fanes – Atmosfera",
        "trigger_sec": 165,
        "panoee_url": "https://tour.panoee.net/69ef35551f0f6b7c7468f0bb",
        "name_it": "Leggenda di Fanes – Atmosfera",
        "name_de": "Fanes-Legende – Atmosphäre",
        "name_en": "Legend of Fanes – Atmosphere"
      }
    ],
    "segments": [
      {
        "segment_id": "L02-01",
        "start_sec": 15,
        "end_sec": 45,
        "duration_sec": 30,
        "label": "Geologia e Pareti Dolomitiche UNESCO",
        "tag": "Paesaggio dolomitico",
        "highlight_descrizione_visiva": "Il tracciato si addentra nell'altopiano aperto sormontato dalle monumentali e verticali pareti rocciose chiare di Croda Rossa e Monte Cristallo, simboli della geologia delle Dolomiti patrimonio UNESCO.",
        "perche_tenerlo": "Fornisce la contestualizzazione geologica fondamentale del tracciato, esaltando il valore del paesaggio dolomitico incontaminato e riconosciuto dall'UNESCO.",
        "confidenza_1_5": 5,
        "label_it": "Geologia e Pareti Dolomitiche UNESCO",
        "tag_it": "Paesaggio dolomitico",
        "highlight_descrizione_visiva_it": "Il tracciato si addentra nell'altopiano aperto sormontato dalle monumentali e verticali pareti rocciose chiare di Croda Rossa e Monte Cristallo, simboli della geologia delle Dolomiti patrimonio UNESCO.",
        "perche_tenerlo_it": "Fornisce la contestualizzazione geologica fondamentale del tracciato, esaltando il valore del paesaggio dolomitico incontaminato e riconosciuto dall'UNESCO.",
        "label_de": "Geologie und Dolomitenwände der UNESCO",
        "label_en": "Geology and UNESCO Dolomite Walls",
        "tag_de": "Dolomitenlandschaft",
        "tag_en": "Dolomite Landscape",
        "highlight_descrizione_visiva_de": "Die Loipe führt in das offene Hochplateau hinein, überragt von den monumentalen und vertikalen, hellen Felswänden der Croda Rossa und des Monte Cristallo, Symbole der UNESCO-Dolomitengeologie.",
        "highlight_descrizione_visiva_en": "The trail leads into the open high plateau, dominated by the monumental and vertical light rock faces of Croda Rossa and Monte Cristallo, symbols of the geology of the UNESCO Dolomites.",
        "perche_tenerlo_de": "Bietet die grundlegende geologische Kontextualisierung der Loipe, die den Wert der unberührten und von der UNESCO anerkannten Dolomitenlandschaft hervorhebt.",
        "perche_tenerlo_en": "Provides fundamental geological context for the trail, highlighting the value of the pristine UNESCO-recognized Dolomite landscape."
      },
      {
        "segment_id": "L02-02",
        "start_sec": 65,
        "end_sec": 95,
        "duration_sec": 30,
        "label": "Höhenloipe - Tracciato Tecnico d'Alta Quota",
        "tag": "Pista tecnica",
        "highlight_descrizione_visiva": "Inquadratura focalizzata sulle caratteristiche tecniche della pista Höhenloipe, con continui saliscendi, curve sagomate perfettamente e pendenze sfidanti che esaltano la preparazione d'alta quota vicino ai rifugi Plätzwiese e Dürrenstein.",
        "perche_tenerlo": "Mostra la tecnicità, la reattività del fondo ad alta quota e la superba battitura della pista, ideale per l'allenamento agonistico e amatoriale.",
        "confidenza_1_5": 5,
        "label_it": "Höhenloipe - Tracciato Tecnico d'Alta Quota",
        "tag_it": "Pista tecnica",
        "highlight_descrizione_visiva_it": "Inquadratura focalizzata sulle caratteristiche tecniche della pista Höhenloipe, con continui saliscendi, curve sagomate perfettamente e pendenze sfidanti che esaltano la preparazione d'alta quota vicino ai rifugi Plätzwiese e Dürrenstein.",
        "perche_tenerlo_it": "Mostra la tecnicità, la reattività del fondo ad alta quota e la superba battitura della pista, ideale per l'allenamento agonistico e amatoriale.",
        "label_de": "Höhenloipe – Anspruchsvolle Höhenloipe",
        "label_en": "Höhenloipe – Technical High-Altitude Trail",
        "tag_de": "Technische Loipe",
        "tag_en": "Technical Trail",
        "highlight_descrizione_visiva_de": "Fokus auf die technischen Merkmale der Höhenloipe, mit ständigen Auf- und Abstiegen, perfekt modellierten Kurven und anspruchsvollen Steigungen, die die Höhenpräparierung in der Nähe der Hütten Plätzwiese und Dürrenstein hervorheben.",
        "highlight_descrizione_visiva_en": "Focus on the technical characteristics of the Höhenloipe trail, with continuous ascents and descents, perfectly shaped curves, and challenging gradients that emphasize the high-altitude preparation near the Plätzwiese and Dürrenstein huts.",
        "perche_tenerlo_de": "Zeigt die technische Beschaffenheit, die Reaktivität des hochalpinen Untergrunds und die hervorragende Präparierung der Loipe, ideal für Wettkampf- und Freizeittraining.",
        "perche_tenerlo_en": "Highlights the technical nature, the responsiveness of the high-altitude terrain, and the superb grooming of the trail, ideal for competitive and amateur training."
      },
      {
        "segment_id": "L02-03",
        "start_sec": 115,
        "end_sec": 145,
        "duration_sec": 30,
        "label": "La Conca Panoramica dell'Altopiano",
        "tag": "Panorama aperto",
        "highlight_descrizione_visiva": "Il percorso raggiunge il punto di massima ampiezza visiva sulla conca dell'altopiano di Plätzwiese, offrendo una sensazionale vista a 360 gradi sotto un cielo terso circondato da cime innevate.",
        "perche_tenerlo": "Questo segmento rappresenta il respiro panoramico e la maestosità dell'orizzonte ad alta quota, elemento chiave per attrarre amanti della natura.",
        "confidenza_1_5": 5,
        "label_it": "La Conca Panoramica dell'Altopiano",
        "tag_it": "Panorama aperto",
        "highlight_descrizione_visiva_it": "Il percorso raggiunge il punto di massima ampiezza visiva sulla conca dell'altopiano di Plätzwiese, offrendo una sensazionale vista a 360 gradi sotto un cielo terso circondato da cime innevate.",
        "perche_tenerlo_it": "Questo segmento rappresenta il respiro panoramico e la maestosità dell'orizzonte ad alta quota, elemento chiave per attrarre amanti della natura.",
        "label_de": "Der Panoramakessel des Hochplateaus",
        "label_en": "The Panoramic Basin of the High Plateau",
        "tag_de": "Offenes Panorama",
        "tag_en": "Open Panorama",
        "highlight_descrizione_visiva_de": "Der Weg erreicht den Punkt der größten Weitsicht über den Kessel des Plätzwiese Hochplateaus und bietet einen sensationellen 360-Grad-Blick unter klarem Himmel, umgeben von schneebedeckten Gipfeln.",
        "highlight_descrizione_visiva_en": "The route reaches the point of maximum visual expanse over the basin of the Plätzwiese High Plateau, offering a sensational 360-degree view under a clear sky, surrounded by snow-covered peaks.",
        "perche_tenerlo_de": "Dieses Segment repräsentiert die Weite des Panoramas und die Majestät des hochalpinen Horizonts, ein Schlüsselelement, um Naturliebhaber anzuziehen.",
        "perche_tenerlo_en": "This segment represents the panoramic breadth and majesty of the high-altitude horizon, a key element to attract nature lovers."
      },
      {
        "segment_id": "L02-04",
        "start_sec": 155,
        "end_sec": 185,
        "duration_sec": 30,
        "label": "Luci e Ombre nella Terra di Fanes",
        "tag": "Leggende alpine",
        "highlight_descrizione_visiva": "Il tracciato scorre lambendo i margini dei fitti boschi alpini e rocce suggestive, dove i giochi di luce, ombre e i contrasti della neve ricreano l'atmosfera misteriosa e fiabesca della celebre leggenda ladina di Fanes.",
        "perche_tenerlo": "Aggiunge un prezioso filo narrativo culturale e mitologico al percorso sciistico, arricchendo l'esperienza sportiva con il folklore locale.",
        "confidenza_1_5": 4,
        "label_it": "Luci e Ombre nella Terra di Fanes",
        "tag_it": "Leggende alpine",
        "highlight_descrizione_visiva_it": "Il tracciato scorre lambendo i margini dei fitti boschi alpini e rocce suggestive, dove i giochi di luce, ombre e i contrasti della neve ricreano l'atmosfera misteriosa e fiabesca della celebre leggenda ladina di Fanes.",
        "perche_tenerlo_it": "Aggiunge un prezioso filo narrativo culturale e mitologico al percorso sciistico, arricchendo l'esperienza sportiva con il folklore locale.",
        "label_de": "Lichter und Schatten im Land von Fanes",
        "label_en": "Lights and Shadows in the Land of Fanes",
        "tag_de": "Alpenlegenden",
        "tag_en": "Alpine Legends",
        "highlight_descrizione_visiva_de": "Die Loipe verläuft entlang der Ränder dichter Alpenwälder und eindrucksvoller Felsen, wo das Spiel von Licht und Schatten sowie die Schneekontraste die geheimnisvolle und märchenhafte Atmosphäre der berühmten ladinischen Fanes-Legende wiederaufleben lassen.",
        "highlight_descrizione_visiva_en": "The trail winds along the edges of dense alpine forests and impressive rocks, where the interplay of light, shadow, and snow contrasts recreate the mysterious and fairytale atmosphere of the famous Ladin legend of Fanes.",
        "perche_tenerlo_de": "Fügt dem Langlauferlebnis einen wertvollen kulturellen und mythologischen Erzählstrang hinzu und bereichert das Sporterlebnis mit lokaler Folklore.",
        "perche_tenerlo_en": "Adds a valuable cultural and mythological narrative thread to the cross-country skiing route, enriching the sporting experience with local folklore."
      },
      {
        "segment_id": "L02-05",
        "start_sec": null,
        "end_sec": null,
        "duration_sec": 0,
        "label": "Alta Via n.1 e Memoria Storica",
        "tag": "Storia e Memoria",
        "highlight_descrizione_visiva": "Nessun elemento storico o della celebre Alta Via n.1 risulta visibile nel footage POV a causa della spessa coltre nevosa invernale e della focalizzazione della telecamera sul piano pista.",
        "perche_tenerlo": "Dichiarazione onesta e accurata della mancata visibilità degli elementi storici e dei sentieri dell'Alta Via n.1 in condizioni invernali.",
        "confidenza_1_5": 5,
        "label_it": "Alta Via n.1 e Memoria Storica",
        "tag_it": "Storia e Memoria",
        "highlight_descrizione_visiva_it": "Nessun elemento storico o della celebre Alta Via n.1 risulta visibile nel footage POV a causa della spessa coltre nevosa invernale e della focalizzazione della telecamera sul piano pista.",
        "perche_tenerlo_it": "Dichiarazione onesta e accurata della mancata visibilità degli elementi storici e dei sentieri dell'Alta Via n.1 in condizioni invernali.",
        "label_de": "Alta Via Nr. 1 und Historische Erinnerung",
        "label_en": "Alta Via No. 1 and Historical Memory",
        "tag_de": "Geschichte und Erinnerung",
        "tag_en": "History and Memory",
        "highlight_descrizione_visiva_de": "Aufgrund der dicken Schneedecke im Winter und der Fokussierung der Kamera auf die Loipe sind im POV-Filmmaterial keine historischen Elemente oder der berühmten Alta Via Nr. 1 sichtbar.",
        "highlight_descrizione_visiva_en": "No historical elements or those of the famous Alta Via No. 1 are visible in the POV footage due to the thick winter snow cover and the camera's focus on the trail surface.",
        "perche_tenerlo_de": "Ehrliche und präzise Darstellung der mangelnden Sichtbarkeit historischer Elemente und der Wege der Alta Via Nr. 1 unter winterlichen Bedingungen.",
        "perche_tenerlo_en": "Honest and accurate statement regarding the non-visibility of historical elements and the paths of Alta Via No. 1 under winter conditions."
      },
      {
        "segment_id": "L02-06",
        "start_sec": 190,
        "end_sec": 220,
        "duration_sec": 30,
        "label": "Area Protetta del Parco Fanes-Sennes-Braies",
        "tag": "Parco Naturale",
        "highlight_descrizione_visiva": "La pista scorre sinuosa e perfettamente integrata nel paesaggio naturale protetto, dove sono visibili cartelli e segnaletica in legno che marcano l'ingresso e la tutela del Parco Naturale Fanes-Sennes-Braies.",
        "perche_tenerlo": "Evidenzia la sostenibilità ecologica del comprensorio sciistico Dolomiti NordicSki e l'importanza del turismo consapevole in un'area naturale altamente protetta.",
        "confidenza_1_5": 5,
        "label_it": "Area Protetta del Parco Fanes-Sennes-Braies",
        "tag_it": "Parco Naturale",
        "highlight_descrizione_visiva_it": "La pista scorre sinuosa e perfettamente integrata nel paesaggio naturale protetto, dove sono visibili cartelli e segnaletica in legno che marcano l'ingresso e la tutela del Parco Naturale Fanes-Sennes-Braies.",
        "perche_tenerlo_it": "Evidenzia la sostenibilità ecologica del comprensorio sciistico Dolomiti NordicSki e l'importanza del turismo consapevole in un'area naturale altamente protetta.",
        "label_de": "Schutzgebiet des Naturparks Fanes-Sennes-Braies",
        "label_en": "Protected Area of Fanes-Sennes-Braies Nature Park",
        "tag_de": "Naturpark",
        "tag_en": "Nature Park",
        "highlight_descrizione_visiva_de": "Die Loipe schlängelt sich harmonisch in die geschützte Naturlandschaft ein, wo Holzschilder und Wegweiser den Eingang und den Schutz des Naturparks Fanes-Sennes-Braies markieren.",
        "highlight_descrizione_visiva_en": "The trail winds sinuously and perfectly integrated into the protected natural landscape, where wooden signs and markers are visible, indicating the entrance and protection of the Fanes-Sennes-Braies Nature Park.",
        "perche_tenerlo_de": "Unterstreicht die ökologische Nachhaltigkeit des Dolomiti NordicSki Skigebiets und die Bedeutung eines bewussten Tourismus in einem streng geschützten Naturgebiet.",
        "perche_tenerlo_en": "Highlights the ecological sustainability of the Dolomiti NordicSki cross-country skiing area and the importance of conscious tourism in a highly protected natural area."
      },
      {
        "segment_id": "L02-07",
        "start_sec": 225,
        "end_sec": 255,
        "duration_sec": 30,
        "label": "L'Essenza Unica di Plätzwiese",
        "tag": "Momento Apice",
        "highlight_descrizione_visiva": "Il segmento definitivo del video, con un'inquadratura di eccezionale impatto estetico che cattura lo sciatore solitario che scivola sull'altopiano sconfinato baciato dal sole, con le maestose montagne sullo sfondo.",
        "perche_tenerlo": "È l'immagine manifesto perfetta per Plätzwiese, in grado di comunicare all'istante l'esclusività e la pace profonda di questa esperienza sciistica.",
        "confidenza_1_5": 5,
        "label_it": "L'Essenza Unica di Plätzwiese",
        "tag_it": "Momento Apice",
        "highlight_descrizione_visiva_it": "Il segmento definitivo del video, con un'inquadratura di eccezionale impatto estetico che cattura lo sciatore solitario che scivola sull'altopiano sconfinato baciato dal sole, con le maestose montagne sullo sfondo.",
        "perche_tenerlo_it": "È l'immagine manifesto perfetta per Plätzwiese, in grado di comunicare all'istante l'esclusività e la pace profonda di questa esperienza sciistica.",
        "label_de": "Das Einzigartige Wesen der Plätzwiese",
        "label_en": "The Unique Essence of Plätzwiese",
        "tag_de": "Höhepunkt",
        "tag_en": "Highlight Moment",
        "highlight_descrizione_visiva_de": "Das entscheidende Segment des Videos, mit einer Aufnahme von außergewöhnlicher ästhetischer Wirkung, die den einsamen Skifahrer einfängt, der über das sonnenverwöhnte, unendliche Hochplateau gleitet, mit den majestätischen Bergen im Hintergrund.",
        "highlight_descrizione_visiva_en": "The definitive segment of the video, featuring a shot of exceptional aesthetic impact that captures the solitary skier gliding across the boundless, sun-kissed high plateau, with majestic mountains in the background.",
        "perche_tenerlo_de": "Es ist das perfekte Manifestbild für die Plätzwiese, das sofort die Exklusivität und tiefe Ruhe dieses Langlauferlebnisses vermittelt.",
        "perche_tenerlo_en": "It is the perfect iconic image for Plätzwiese, capable of instantly conveying the exclusivity and profound peace of this cross-country skiing experience."
      }
    ],
    "name_it": "3 Zinnen Dolomiten – Prags / Plätzwiese-Braies",
    "name_de": "3 Zinnen Dolomiten – Prags / Plätzwiese",
    "name_en": "3 Zinnen Dolomiten – Prags / Plätzwiese-Braies",
    "description_it": "Mappatura e segmentazione narrativa della pista Höhenloipe sull'Altopiano di Plätzwiese a Braies. Un tracciato ad alta quota nel Parco Naturale Fanes-Sennes-Braies con viste spettacolari sulle vette dolomitiche patrimonio UNESCO.",
    "description_de": "Kartierung und narrative Segmentierung der Höhenloipe auf dem Plätzwiese Hochplateau in Prags. Eine Höhenloipe im Naturpark Fanes-Sennes-Braies mit spektakulären Ausblicken auf die UNESCO-Dolomitengipfel.",
    "description_en": "Mapping and narrative segmentation of the Höhenloipe trail on the Plätzwiese High Plateau in Braies. A high-altitude track in the Fanes-Sennes-Braies Nature Park with spectacular views of the UNESCO Dolomite peaks.",
    "subName_de": "Höhenloipe – Plätzwiese Hochplateau",
    "subName_en": "High-Altitude Trail – Plätzwiese High Plateau",
    "pisteText_de": "Höhenloipe – Plätzwiese Hochplateau",
    "pisteText_en": "High-Altitude Trail – Plätzwiese High Plateau",
    "openingGuarantee_de": "Höhenloipe mit garantierter Naturschneesicherheit. Zugang von Prags mit dem Shuttlebus oder zu Fuß vom Hochplateau. Die Höhenloipe zählt zu den spektakulärsten Panoramaloipen des DNS-Netzwerks.",
    "openingGuarantee_en": "High-altitude trail with guaranteed natural snow. Access from Braies/Prags by shuttle or on foot from the high plateau. The Höhenloipe is among the most spectacular panoramic trails in the DNS network.",
    "scenicDetails_de": "Das Plätzwiese Hochplateau im Naturpark Fanes-Sennes-Braies, mit freiem Blick auf die UNESCO-Dolomiten. Land der Fanes-Legende. Die Höhenloipe führt über das Hochplateau mit 360°-Panoramablicken auf die Dolomitenketten.",
    "scenicDetails_en": "The Plätzwiese High Plateau in the Fanes-Sennes-Braies Nature Park, with open views of the UNESCO Dolomites. Land of the Fanes legend. The Höhenloipe traverses the high-altitude plateau with 360° panoramic views of the Dolomite mountain ranges.",
    "gpxUrls": [
      "https://www.dolomititenero.it/gpx/braies-plaetzwiese.gpx"
    ]
  },
  {
    "id": "antholz-see",
    "prefix": "L04",
    "name": "Antholzertal / Anterselva – Biathlonzentrum & Antholzer See",
    "subName": "Südtirol Arena → Lago di Anterselva → Passo Stalle",
    "videoId": "EhGiPqWaWKw",
    "durationText": "03:39 (219s)",
    "videoTitle": "DolomitiNordicSki Anterselva Antholzertal Antholzer See Seeloipe",
    "description": "STRADA B — Un percorso volto all'eccellenza sportiva, alla wilderness alpina e alle connessioni transfrontaliere. Il tracciato d'alta quota unisce l'iconica Südtirol Arena, venue olimpica dei Giochi Milano-Cortina 2026, con il maestoso scenario del Lago di Anterselva protetto dalle Vedrette di Ries e l'accesso al Passo Stalle confinante con l'Austria.",
    "pisteText": "Loipe della Südtirol Arena, anello del Lago di Anterselva e raccordo per Passo Stalle",
    "openingGuarantee": "La Südtirol Arena garantisce 20 km di loipe olimpiche con neve tecnica tutto l'inverno. Stessa venue delle Olimpiadi Milano-Cortina 2026. Apertura dall'8 dicembre, standard World Cup IBU.",
    "scenicDetails": "Dalla Südtirol Arena olimpica (1.600 m) al Lago di Anterselva ghiacciato nel Parco Naturale Vedrette di Ries, fino al Passo Stalle (2.052 m) — porta verso il Tirolo austriaco e il Parco Nazionale degli Alti Tauri. La più grande area protetta d'Europa.",
    "workNotes": "STRADA B — eccellenza e abbondanza narrativa. Venue olimpica Milano-Cortina 2026 con massima capienza spettatori di tutti i Giochi (19.000). Record Mondiali 2007: 117.000 spettatori in una settimana. 5+1 hotspot informativi: arena, biathlon spiegato, innevamento, lago, passo stalle, parco naturale. Passo Stalle = link narrativo con Osttirol/Obertilliach: stessa rete transfrontaliera, Defereggental in mezzo. Certificazione GSTC sostenibilità per il Biathlon Center. Nota: H04-02 riprende i dati di Oberrasen (Strada A) ma in chiave positiva — stessa tecnologia, eccellenza.",
    "isPlaceholder": false,
    "hotspots": [
      {
        "id": "H04-01",
        "name": "Südtirol Arena – Venue Olimpica Milano-Cortina 2026",
        "trigger_sec": 25,
        "panoee_url": "https://tour.panoee.net/69ef3576ba256043224ff72a",
        "infoText": "• Costruita 1969, aperta 1971\n• Impianto più alto del World Cup IBU: 1.600 m slm\n• Capienza: fino a 19.000 spettatori (configurazione olimpica) / 21.000 totali (14.500 seduti + 6.500 lungo pista)\n• Venue con la più alta capienza spettatori di tutti i Giochi Milano-Cortina 2026\n• 6 edizioni Mondiali: 1975, 1976, 1983, 1995, 2007, 2020\n• World Cup IBU ogni gennaio da oltre 50 anni\n• Mondiali 2007: 117.000 spettatori in una settimana, picco 23.000 in un solo giorno\n• World Cup normale: ~60.000 spettatori paganti in 4 giorni\n• Modernizzata 2007 e 2024 per le Olimpiadi\n• 20 km di loipe perfettamente preparate\n• Certificazione GSTC per sostenibilità\n• La più importante competizione di sport invernali in Italia",
        "name_it": "Südtirol Arena – Venue Olimpica Milano-Cortina 2026",
        "infoText_it": "• Costruita 1969, aperta 1971\n• Impianto più alto del World Cup IBU: 1.600 m slm\n• Capienza: fino a 19.000 spettatori (configurazione olimpica) / 21.000 totali (14.500 seduti + 6.500 lungo pista)\n• Venue con la più alta capienza spettatori di tutti i Giochi Milano-Cortina 2026\n• 6 edizioni Mondiali: 1975, 1976, 1983, 1995, 2007, 2020\n• World Cup IBU ogni gennaio da oltre 50 anni\n• Mondiali 2007: 117.000 spettatori in una settimana, picco 23.000 in un solo giorno\n• World Cup normale: ~60.000 spettatori paganti in 4 giorni\n• Modernizzata 2007 e 2024 per le Olimpiadi\n• 20 km di loipe perfettamente preparate\n• Certificazione GSTC per sostenibilità\n• La più importante competizione di sport invernali in Italia",
        "name_de": "Südtirol Arena – Olympische Wettkampfstätte Milano-Cortina 2026",
        "name_en": "Südtirol Arena – Milano-Cortina 2026 Olympic Venue",
        "infoText_de": "• Erbaut 1969, eröffnet 1971\n• Höchste Anlage im IBU Weltcup: 1.600 m ü.d.M.\n• Kapazität: bis zu 19.000 Zuschauer (Olympia-Konfiguration) / 21.000 insgesamt (14.500 Sitzplätze + 6.500 entlang der Loipe)\n• Wettkampfstätte mit der höchsten Zuschauerkapazität aller Spiele Milano-Cortina 2026\n• 6 Weltmeisterschaften: 1975, 1976, 1983, 1995, 2007, 2020\n• IBU Weltcup jedes Jahr im Januar seit über 50 Jahren\n• Weltmeisterschaften 2007: 117.000 Zuschauer in einer Woche, Spitzenwert 23.000 an einem einzigen Tag\n• Normaler Weltcup: ~60.000 zahlende Zuschauer an 4 Tagen\n• Modernisiert 2007 und 2024 für die Olympischen Spiele\n• 20 km perfekt präparierte Loipen\n• GSTC-Zertifizierung für Nachhaltigkeit\n• Der wichtigste Wintersportwettbewerb in Italien",
        "infoText_en": "• Built 1969, opened 1971\n• Highest venue of the IBU World Cup: 1,600 m above sea level\n• Capacity: up to 19,000 spectators (Olympic configuration) / 21,000 total (14,500 seated + 6,500 along the track)\n• Venue with the highest spectator capacity of all Milano-Cortina 2026 Games\n• 6 World Championships: 1975, 1976, 1983, 1995, 2007, 2020\n• IBU World Cup every January for over 50 years\n• 2007 World Championships: 117,000 spectators in one week, peak of 23,000 in a single day\n• Normal World Cup: ~60,000 paying spectators over 4 days\n• Modernized in 2007 and 2024 for the Olympics\n• 20 km of perfectly prepared trails\n• GSTC certification for sustainability\n• The most important winter sports competition in Italy"
      },
      {
        "id": "H04-01b",
        "name": "Cos'è il Biathlon – lo sport più televisivo degli sport invernali",
        "trigger_sec": 35,
        "panoee_url": "https://tour.panoee.net/69ef3576ba256043224ff72a",
        "infoText": "• Combinazione di sci di fondo + tiro a segno\n• Origine: tradizione militare scandinava, cacciatori nordici su sci con fucile\n• Dal 1960 sport olimpico (Squaw Valley)\n• Il più seguito sport invernale in TV in Europa: milioni di spettatori per ogni gara World Cup\n• Poligono: 5 bersagli a 50 m di distanza\n  - Tiro a terra (prone): bersaglio 4,5 cm di diametro\n  - Tiro in piedi (standing): bersaglio 11,5 cm\n• Ogni bersaglio mancato = 1 minuto di penalità (o giro del poligono da 150 m)\n• Distanze gara: Sprint 7,5/10 km, Inseguimento 10/12,5 km, Mass Start 12,5/15 km, Individuale 15/20 km, Staffetta 4x6/4x7,5 km\n• La difficoltà: abbassare il battito cardiaco da 180 bpm (in gara) a livello sufficiente per mirare in pochi secondi — concentrazione + resistenza fisica\n• Anterselva ospita il World Cup IBU ogni gennaio da oltre 50 anni: uno degli appuntamenti fissi più amati del calendario invernale europeo",
        "name_it": "Cos'è il Biathlon – lo sport più televisivo degli sport invernali",
        "infoText_it": "• Combinazione di sci di fondo + tiro a segno\n• Origine: tradizione militare scandinava, cacciatori nordici su sci con fucile\n• Dal 1960 sport olimpico (Squaw Valley)\n• Il più seguito sport invernale in TV in Europa: milioni di spettatori per ogni gara World Cup\n• Poligono: 5 bersagli a 50 m di distanza\n  - Tiro a terra (prone): bersaglio 4,5 cm di diametro\n  - Tiro in piedi (standing): bersaglio 11,5 cm\n• Ogni bersaglio mancato = 1 minuto di penalità (o giro del poligono da 150 m)\n• Distanze gara: Sprint 7,5/10 km, Inseguimento 10/12,5 km, Mass Start 12,5/15 km, Individuale 15/20 km, Staffetta 4x6/4x7,5 km\n• La difficoltà: abbassare il battito cardiaco da 180 bpm (in gara) a livello sufficiente per mirare in pochi secondi — concentrazione + resistenza fisica\n• Anterselva ospita il World Cup IBU ogni gennaio da oltre 50 anni: uno degli appuntamenti fissi più amati del calendario invernale europeo",
        "name_de": "Was ist Biathlon – der meistgesehene Wintersport im Fernsehen",
        "name_en": "What is Biathlon – the most televised winter sport",
        "infoText_de": "• Kombination aus Langlauf + Sportschießen\n• Ursprung: skandinavische Militärtradition, nordische Jäger auf Skiern mit Gewehr\n• Seit 1960 olympische Sportart (Squaw Valley)\n• Der meistgesehene Wintersport im Fernsehen in Europa: Millionen von Zuschauern pro Weltcup-Rennen\n• Schießstand: 5 Ziele in 50 m Entfernung\n  - Liegendschießen (prone): Ziel 4,5 cm Durchmesser\n  - Stehendschießen (standing): Ziel 11,5 cm\n• Jedes verfehlte Ziel = 1 Minute Zeitstrafe (oder 150 m Strafrunde)\n• Wettkampfdistanzen: Sprint 7,5/10 km, Verfolgung 10/12,5 km, Massenstart 12,5/15 km, Einzel 15/20 km, Staffel 4x6/4x7,5 km\n• Die Herausforderung: den Herzschlag von 180 bpm (im Wettkampf) in wenigen Sekunden auf ein ausreichendes Niveau zum Zielen zu senken — Konzentration + körperliche Ausdauer\n• Antholz ist seit über 50 Jahren jeden Januar Gastgeber des IBU Weltcups: eines der beliebtesten Fixpunkte im europäischen Winterkalender",
        "infoText_en": "• Combination of cross-country skiing + target shooting\n• Origin: Scandinavian military tradition, Nordic hunters on skis with rifles\n• Olympic sport since 1960 (Squaw Valley)\n• The most-watched winter sport on TV in Europe: millions of spectators for each World Cup race\n• Shooting range: 5 targets at 50 m distance\n  - Prone shooting: 4.5 cm diameter target\n  - Standing shooting: 11.5 cm target\n• Each missed target = 1 minute penalty (or 150 m penalty loop)\n• Race distances: Sprint 7.5/10 km, Pursuit 10/12.5 km, Mass Start 12.5/15 km, Individual 15/20 km, Relay 4x6/4x7.5 km\n• The challenge: lowering the heart rate from 180 bpm (during the race) to a sufficient level to aim in a few seconds — concentration + physical endurance\n• Anterselva has hosted the IBU World Cup every January for over 50 years: one of the most beloved fixed events on the European winter calendar"
      },
      {
        "id": "H04-02",
        "name": "Innevamento olimpico – i numeri reali",
        "trigger_sec": 65,
        "panoee_url": "https://tour.panoee.net/69ef3576ba256043224ff72a",
        "infoText": "• 60.000 m³ neve prodotta/anno per il Biathlon Center\n• Costo ~4,50 €/m³, totale ~270.000 €/stagione solo neve\n• Trasporto interno neve nello stadio: ~30.000 €/stagione\n• Standard World Cup: curve fino a 8m larghezza, 50 cm spessore neve minimo\n• Acqua: ~930-1.020 litri per giornata sciatore\n• Energia: 5-6 kWh per giornata sciatore\n• CO₂ innevamento: 120-1.230g per giornata sciatore\n• Per confronto: trasporto casa-piste = 50-75% delle emissioni totali della vacanza sci\n• Energia: prevalentemente da fonti rinnovabili (Ökostrom)\n• Fonte: Aigner, Mayer, Steiger 2026 + DNS Statusbericht",
        "name_it": "Innevamento olimpico – i numeri reali",
        "infoText_it": "• 60.000 m³ neve prodotta/anno per il Biathlon Center\n• Costo ~4,50 €/m³, totale ~270.000 €/stagione solo neve\n• Trasporto interno neve nello stadio: ~30.000 €/stagione\n• Standard World Cup: curve fino a 8m larghezza, 50 cm spessore neve minimo\n• Acqua: ~930-1.020 litri per giornata sciatore\n• Energia: 5-6 kWh per giornata sciatore\n• CO₂ innevamento: 120-1.230g per giornata sciatore\n• Per confronto: trasporto casa-piste = 50-75% delle emissioni totali della vacanza sci\n• Energia: prevalentemente da fonti rinnovabili (Ökostrom)\n• Fonte: Aigner, Mayer, Steiger 2026 + DNS Statusbericht",
        "name_de": "Olympische Beschneiung – die wahren Zahlen",
        "name_en": "Olympic Snowmaking – the real numbers",
        "infoText_de": "• 60.000 m³ Kunstschnee/Jahr für das Biathlonzentrum\n• Kosten ~4,50 €/m³, insgesamt ~270.000 €/Saison nur für Schnee\n• Interner Schneetransport im Stadion: ~30.000 €/Saison\n• Weltcup-Standard: Kurven bis zu 8 m Breite, mind. 50 cm Schneehöhe\n• Wasser: ~930-1.020 Liter pro Skifahrer-Tag\n• Energie: 5-6 kWh pro Skifahrer-Tag\n• CO₂-Emissionen Beschneiung: 120-1.230 g pro Skifahrer-Tag\n• Zum Vergleich: Transport Heim-Loipe = 50-75% der gesamten Emissionen des Skiurlaubs\n• Energie: hauptsächlich aus erneuerbaren Quellen (Ökostrom)\n• Quelle: Aigner, Mayer, Steiger 2026 + DNS Statusbericht",
        "infoText_en": "• 60,000 m³ of snow produced annually for the Biathlon Centre\n• Cost ~€4.50/m³, total ~€270,000/season for snow alone\n• Internal snow transport within the stadium: ~€30,000/season\n• World Cup Standard: curves up to 8m wide, minimum 50 cm snow depth\n• Water: ~930-1,020 litres per skier-day\n• Energy: 5-6 kWh per skier-day\n• CO₂ snowmaking: 120-1,230g per skier-day\n• For comparison: home-to-slopes transport = 50-75% of total ski holiday emissions\n• Energy: predominantly from renewable sources (green electricity)\n• Source: Aigner, Mayer, Steiger 2026 + DNS Status Report"
      },
      {
        "id": "H04-03",
        "name": "Lago di Anterselva / Antholzer See",
        "trigger_sec": 95,
        "panoee_url": "https://tour.panoee.net/69ef3576ba256043224ff72a",
        "infoText": "• Quota: 1.642 m slm\n• Terzo lago naturale più grande dell'Alto Adige\n• Nel Parco Naturale Vedrette di Ries-Aurina\n• In inverno: lago ghiacciato, pattinaggio sul ghiaccio\n• Sentiero naturalistico attorno al lago: 16 stazioni informative, inaugurato 2003\n• Estate: giro lago accessibile anche con carrozzina\n• Navetta 2 laghi (estate): dal Biathlon Center fino al Passo Stalle e Lago Obersee\n• Alto Adige conta oltre 400 laghi, la maggior parte sopra i 2.000 m",
        "name_it": "Lago di Anterselva / Antholzer See",
        "infoText_it": "• Quota: 1.642 m slm\n• Terzo lago naturale più grande dell'Alto Adige\n• Nel Parco Naturale Vedrette di Ries-Aurina\n• In inverno: lago ghiacciato, pattinaggio sul ghiaccio\n• Sentiero naturalistico attorno al lago: 16 stazioni informative, inaugurato 2003\n• Estate: giro lago accessibile anche con carrozzina\n• Navetta 2 laghi (estate): dal Biathlon Center fino al Passo Stalle e Lago Obersee\n• Alto Adige conta oltre 400 laghi, la maggior parte sopra i 2.000 m",
        "name_de": "Antholzer See",
        "name_en": "Lake Anterselva / Antholzer See",
        "infoText_de": "• Höhe: 1.642 m ü.d.M.\n• Drittgrößter Natursee Südtirols\n• Im Naturpark Rieserferner-Ahrn\n• Im Winter: zugefrorener See, Eislaufen\n• Naturlehrpfad um den See: 16 Infostationen, eröffnet 2003\n• Sommer: Seerundweg auch mit Kinderwagen zugänglich\n• 2-Seen-Shuttle (Sommer): vom Biathlonzentrum bis zum Staller Sattel und Obersee\n• Südtirol zählt über 400 Seen, die meisten über 2.000 m",
        "infoText_en": "• Altitude: 1,642 m above sea level\n• Third largest natural lake in South Tyrol\n• In the Vedrette di Ries-Aurina Nature Park\n• In winter: frozen lake, ice skating\n• Nature trail around the lake: 16 information stations, opened 2003\n• Summer: lake circuit also accessible with a stroller\n• 2-Lakes Shuttle (summer): from the Biathlon Centre to Stalle Pass and Lake Obersee\n• South Tyrol boasts over 400 lakes, most of them above 2,000 m"
      },
      {
        "id": "H04-04",
        "name": "Passo Stalle / Staller Sattel – confine Europa",
        "trigger_sec": 165,
        "panoee_url": "https://tour.panoee.net/69ef3576ba256043224ff72a",
        "infoText": "• Quota: 2.052 m slm\n• Confine Italia-Austria: Alto Adige / Tirolo Orientale\n• Collega Val di Anterselva con Defereggental austriaca\n• Confine tra 2 parchi naturali: Vedrette di Ries (IT) e Alti Tauri (AT) — la più grande area protetta d'Europa\n• Curiosità: traffico a senso unico alternato con semaforo (15 minuti per direzione) per larghezza stradale 2,5 m\n• Oltre il passo: Lago Obersee (2.016 m) e rifugio Staller Alm / Alpengasthaus\n• In inverno: strada chiusa ai veicoli, aperta come tracciato fondo/escursionistico e slittino\n• Storia: via dei contrabbandieri; nel lago Obersee ritrovata una canoa di 1.000 anni fa\n• Connessione DNS: da qui si raggiunge la rete Defereggental e Osttirol (Obertilliach)",
        "name_it": "Passo Stalle / Staller Sattel – confine Europa",
        "infoText_it": "• Quota: 2.052 m slm\n• Confine Italia-Austria: Alto Adige / Tirolo Orientale\n• Collega Val di Anterselva con Defereggental austriaca\n• Confine tra 2 parchi naturali: Vedrette di Ries (IT) e Alti Tauri (AT) — la più grande area protetta d'Europa\n• Curiosità: traffico a senso unico alternato con semaforo (15 minuti per direzione) per larghezza stradale 2,5 m\n• Oltre il passo: Lago Obersee (2.016 m) e rifugio Staller Alm / Alpengasthaus\n• In inverno: strada chiusa ai veicoli, aperta come tracciato fondo/escursionistico e slittino\n• Storia: via dei contrabbandieri; nel lago Obersee ritrovata una canoa di 1.000 anni fa\n• Connessione DNS: da qui si raggiunge la rete Defereggental e Osttirol (Obertilliach)",
        "name_de": "Staller Sattel – Grenze Europas",
        "name_en": "Stalle Pass / Staller Sattel – European Border",
        "infoText_de": "• Höhe: 2.052 m ü.d.M.\n• Grenze Italien-Österreich: Südtirol / Osttirol\n• Verbindet Antholzertal mit dem österreichischen Defereggental\n• Grenze zwischen 2 Naturparks: Rieserferner-Ahrn (IT) und Hohe Tauern (AT) — das größte Schutzgebiet Europas\n• Besonderheit: Einbahnstraßenverkehr mit Ampel (15 Minuten pro Richtung) wegen 2,5 m Straßenbreite\n• Jenseits des Passes: Obersee (2.016 m) und Staller Alm / Alpengasthaus\n• Im Winter: Straße für Fahrzeuge gesperrt, offen als Langlauf-/Wanderroute und Rodelbahn\n• Geschichte: Schmugglerweg; im Obersee wurde ein 1.000 Jahre altes Kanu gefunden\n• DNS-Verbindung: Von hier aus erreicht man das Defereggental und das Osttiroler Loipennetz (Obertilliach)",
        "infoText_en": "• Altitude: 2,052 m above sea level\n• Italy-Austria border: South Tyrol / East Tyrol\n• Connects Antholz Valley with the Austrian Defereggental\n• Border between 2 nature parks: Vedrette di Ries (IT) and Hohe Tauern (AT) — Europe's largest protected area\n• Curiosity: alternating one-way traffic with traffic lights (15 minutes per direction) due to 2.5 m road width\n• Beyond the pass: Lake Obersee (2,016 m) and Staller Alm / Alpengasthaus mountain hut\n• In winter: road closed to vehicles, open as a cross-country skiing/hiking trail and toboggan run\n• History: smugglers' route; a 1,000-year-old canoe was found in Lake Obersee\n• DNS Connection: From here, you can reach the Defereggental and East Tyrol (Obertilliach) trail network"
      },
      {
        "id": "H04-05",
        "name": "Parco Naturale Vedrette di Ries-Aurina",
        "trigger_sec": 130,
        "panoee_url": "https://tour.panoee.net/69ef3576ba256043224ff72a",
        "infoText": "• Forma un comprensorio unico col Parco Nazionale Alti Tauri (AT): la più estesa area protetta d'Europa\n• 38 montagne oltre i 3.000 m\n• Ricchissimo di ghiacciai, laghi e corsi d'acqua\n• Il Lago di Anterselva è al confine sud-est del parco\n• Il Passo Stalle segna il confine con gli Alti Tauri\n• Biathlon Center certificato GSTC per sostenibilità",
        "name_it": "Parco Naturale Vedrette di Ries-Aurina",
        "infoText_it": "• Forma un comprensorio unico col Parco Nazionale Alti Tauri (AT): la più estesa area protetta d'Europa\n• 38 montagne oltre i 3.000 m\n• Ricchissimo di ghiacciai, laghi e corsi d'acqua\n• Il Lago di Anterselva è al confine sud-est del parco\n• Il Passo Stalle segna il confine con gli Alti Tauri\n• Biathlon Center certificato GSTC per sostenibilità",
        "name_de": "Naturpark Rieserferner-Ahrn",
        "name_en": "Vedrette di Ries-Aurina Nature Park",
        "infoText_de": "• Bildet ein einzigartiges Schutzgebiet mit dem Nationalpark Hohe Tauern (AT): das größte Schutzgebiet Europas\n• 38 Berge über 3.000 m\n• Sehr reich an Gletschern, Seen und Wasserläufen\n• Der Antholzer See liegt an der Südostgrenze des Parks\n• Der Staller Sattel markiert die Grenze zu den Hohen Tauern\n• Biathlonzentrum mit GSTC-Zertifizierung für Nachhaltigkeit",
        "infoText_en": "• Forms a unique protected area with the Hohe Tauern National Park (AT): Europe's largest protected area\n• 38 mountains over 3,000 m\n• Rich in glaciers, lakes, and waterways\n• Lake Anterselva is on the southeast border of the park\n• Stalle Pass marks the border with the Hohe Tauern\n• Biathlon Centre GSTC certified for sustainability"
      }
    ],
    "segments": [
      {
        "segment_id": "L04-01",
        "start_sec": 10,
        "end_sec": 40,
        "duration_sec": 30,
        "label": "Südtirol Arena – Venue Olimpica e Internazionale",
        "tag": "Venue Olimpica",
        "highlight_descrizione_visiva": "La telecamera transita attraverso lo splendido catino della Südtirol Arena a 1.600 m di altitudine. Si notano chiaramente le imponenti tribune spettatori, le bandiere internazionali del World Cup IBU e l'infrastruttura d'avanguardia del poligono di tiro.",
        "perche_tenerlo": "Presenta la venue olimpica di Milano-Cortina 2026, lo stadio di biathlon più alto e blasonato del circuito mondiale, stabilendo l'eccellenza assoluta (Strada B) del tracciato.",
        "confidenza_1_5": 5,
        "label_it": "Südtirol Arena – Venue Olimpica e Internazionale",
        "tag_it": "Venue Olimpica",
        "highlight_descrizione_visiva_it": "La telecamera transita attraverso lo splendido catino della Südtirol Arena a 1.600 m di altitudine. Si notano chiaramente le imponenti tribune spettatori, le bandiere internazionali del World Cup IBU e l'infrastruttura d'avanguardia del poligono di tiro.",
        "perche_tenerlo_it": "Presenta la venue olimpica di Milano-Cortina 2026, lo stadio di biathlon più alto e blasonato del circuito mondiale, stabilendo l'eccellenza assoluta (Strada B) del tracciato.",
        "label_de": "Südtirol Arena – Olympische und Internationale Wettkampfstätte",
        "label_en": "Südtirol Arena – Olympic and International Venue",
        "tag_de": "Olympische Wettkampfstätte",
        "tag_en": "Olympic Venue",
        "highlight_descrizione_visiva_de": "Die Kamera fährt durch das prächtige Stadion der Südtirol Arena auf 1.600 m Höhe. Deutlich sichtbar sind die imposanten Zuschauertribünen, die internationalen IBU Weltcup-Flaggen und die hochmoderne Infrastruktur des Schießstandes.",
        "highlight_descrizione_visiva_en": "The camera passes through the magnificent stadium bowl of the Südtirol Arena at 1,600 m altitude. Clearly visible are the impressive spectator stands, the international IBU World Cup flags, and the advanced infrastructure of the shooting range.",
        "perche_tenerlo_de": "Zeigt die olympische Wettkampfstätte von Milano-Cortina 2026, das höchstgelegene und renommierteste Biathlonstadion der Welt, und etabliert damit die absolute Exzellenz (Strada B) der Strecke.",
        "perche_tenerlo_en": "Presents the Milano-Cortina 2026 Olympic venue, the highest and most prestigious biathlon stadium in the world, thus establishing the absolute excellence (Route B) of the track."
      },
      {
        "segment_id": "L04-02",
        "start_sec": 45,
        "end_sec": 75,
        "duration_sec": 30,
        "label": "Loipe Olimpica – Eccellenza Tecnica di Preparazione",
        "tag": "Infrastruttura Sportiva",
        "highlight_descrizione_visiva": "Dettaglio ravvicinato della loipe olimpica di Anterselva, eccezionalmente ampia, con curve tecniche perfettamente modellate e un manto nevoso compatto e uniforme battuto ad arte per soddisfare gli atleti dell'élite mondiale.",
        "perche_tenerlo": "Mostra lo standard qualitativo d'eccellenza dello sci di fondo agonistico ad Anterselva, celebrando la qualità ingegneristica e lo spessore minimo richiesto per le competizioni d'élite.",
        "confidenza_1_5": 5,
        "label_it": "Loipe Olimpica – Eccellenza Tecnica di Preparazione",
        "tag_it": "Infrastruttura Sportiva",
        "highlight_descrizione_visiva_it": "Dettaglio ravvicinato della loipe olimpica di Anterselva, eccezionalmente ampia, con curve tecniche perfettamente modellate e un manto nevoso compatto e uniforme battuto ad arte per soddisfare gli atleti dell'élite mondiale.",
        "perche_tenerlo_it": "Mostra lo standard qualitativo d'eccellenza dello sci di fondo agonistico ad Anterselva, celebrando la qualità ingegneristica e lo spessore minimo richiesto per le competizioni d'élite.",
        "label_de": "Olympische Loipe – Technische Exzellenz der Präparierung",
        "label_en": "Olympic Trail – Technical Excellence in Preparation",
        "tag_de": "Sportinfrastruktur",
        "tag_en": "Sports Infrastructure",
        "highlight_descrizione_visiva_de": "Nahaufnahme der olympischen Loipe von Antholz, außergewöhnlich breit, mit perfekt modellierten technischen Kurven und einer kompakten, gleichmäßigen Schneedecke, die kunstvoll für die Athleten der Weltelite präpariert wurde.",
        "highlight_descrizione_visiva_en": "Close-up detail of the exceptionally wide Olympic trail in Anterselva, with perfectly shaped technical curves and a compact, uniform snow cover expertly groomed to satisfy elite world athletes.",
        "perche_tenerlo_de": "Zeigt den exzellenten Qualitätsstandard des Langlaufsports in Antholz und würdigt die Ingenieurskunst sowie die Mindestschneehöhe, die für Elite-Wettkämpfe erforderlich ist.",
        "perche_tenerlo_en": "Showcases the excellent quality standard of competitive cross-country skiing in Anterselva, celebrating the engineering quality and minimum snow depth required for elite competitions."
      },
      {
        "segment_id": "L04-03",
        "start_sec": 80,
        "end_sec": 110,
        "duration_sec": 30,
        "label": "Il Fascino Silente del Lago di Anterselva",
        "tag": "Natura Contemplativa",
        "highlight_descrizione_visiva": "La telecamera POV scivola lungo la loipe adiacente alla superficie immacolata e ghiacciata del Lago di Anterselva (Antholzer See). L'atmosfera è quieta e solenne, incorniciata da una foresta innevata e dalle ripide vette del massiccio circostante.",
        "perche_tenerlo": "Rappresenta il momento di pura immersione e contemplazione della natura alpina d'alta quota, valorizzando il terzo lago naturale più grande dell'Alto Adige.",
        "confidenza_1_5": 5,
        "label_it": "Il Fascino Silente del Lago di Anterselva",
        "tag_it": "Natura Contemplativa",
        "highlight_descrizione_visiva_it": "La telecamera POV scivola lungo la loipe adiacente alla superficie immacolata e ghiacciata del Lago di Anterselva (Antholzer See). L'atmosfera è quieta e solenne, incorniciata da una foresta innevata e dalle ripide vette del massiccio circostante.",
        "perche_tenerlo_it": "Rappresenta il momento di pura immersione e contemplazione della natura alpina d'alta quota, valorizzando il terzo lago naturale più grande dell'Alto Adige.",
        "label_de": "Der stille Reiz des Antholzer Sees",
        "label_en": "The Silent Charm of Lake Anterselva",
        "tag_de": "Kontemplative Natur",
        "tag_en": "Contemplative Nature",
        "highlight_descrizione_visiva_de": "Die POV-Kamera gleitet entlang der Loipe, die an die makellose und zugefrorene Oberfläche des Antholzer Sees grenzt. Die Atmosphäre ist ruhig und feierlich, umrahmt von einem verschneiten Wald und den steilen Gipfeln des umliegenden Massivs.",
        "highlight_descrizione_visiva_en": "The POV camera glides along the trail adjacent to the immaculate and frozen surface of Lake Anterselva (Antholzer See). The atmosphere is quiet and solemn, framed by a snow-covered forest and the steep peaks of the surrounding massif.",
        "perche_tenerlo_de": "Stellt den Moment des reinen Eintauchens und der Kontemplation der hochalpinen Natur dar und hebt den drittgrößten Natursee Südtirols hervor.",
        "perche_tenerlo_en": "Represents a moment of pure immersion and contemplation of high-alpine nature, highlighting South Tyrol's third-largest natural lake."
      },
      {
        "segment_id": "L04-04",
        "start_sec": 115,
        "end_sec": 145,
        "duration_sec": 30,
        "label": "Wilderness nel Parco Naturale Vedrette di Ries-Aurina",
        "tag": "Ambiente Protetto",
        "highlight_descrizione_visiva": "Il tracciato attraversa boschi incontaminati e fitte abetaie cariche di neve fresca, delimitati da cartelli espositivi in legno che contrassegnano la riserva e la salvaguardia ecologica del Parco Naturale Vedrette di Ries-Aurina.",
        "perche_tenerlo": "Evidenzia il valore naturalistico e l'impeccabile integrazione ambientale della pista in un territorio protetto e certificato GSTC per la sostenibilità turistica.",
        "confidenza_1_5": 5,
        "label_it": "Wilderness nel Parco Naturale Vedrette di Ries-Aurina",
        "tag_it": "Ambiente Protetto",
        "highlight_descrizione_visiva_it": "Il tracciato attraversa boschi incontaminati e fitte abetaie cariche di neve fresca, delimitati da cartelli espositivi in legno che contrassegnano la riserva e la salvaguardia ecologica del Parco Naturale Vedrette di Ries-Aurina.",
        "perche_tenerlo_it": "Evidenzia il valore naturalistico e l'impeccabile integrazione ambientale della pista in un territorio protetto e certificato GSTC per la sostenibilità turistica.",
        "label_de": "Wildnis im Naturpark Rieserferner-Ahrn",
        "label_en": "Wilderness in the Vedrette di Ries-Aurina Nature Park",
        "tag_de": "Schutzgebiet",
        "tag_en": "Protected Area",
        "highlight_descrizione_visiva_de": "Die Loipe führt durch unberührte Wälder und dichte, schneebedeckte Fichtenhaine, begrenzt von hölzernen Informationstafeln, die das Schutzgebiet und den ökologischen Schutz des Naturparks Rieserferner-Ahrn kennzeichnen.",
        "highlight_descrizione_visiva_en": "The trail passes through pristine forests and dense, snow-laden spruce groves, marked by wooden display boards indicating the reserve and ecological protection of the Vedrette di Ries-Aurina Nature Park.",
        "perche_tenerlo_de": "Hebt den Naturwert und die tadellose Umweltintegration der Loipe in einem geschützten und GSTC-zertifizierten Gebiet für touristische Nachhaltigkeit hervor.",
        "perche_tenerlo_en": "Highlights the natural value and impeccable environmental integration of the trail within a protected and GSTC-certified area for tourism sustainability."
      },
      {
        "segment_id": "L04-05",
        "start_sec": 150,
        "end_sec": 180,
        "duration_sec": 30,
        "label": "Raccordo Passo Stalle – Collegamento Transfrontaliero",
        "tag": "Rete Transfrontaliera",
        "highlight_descrizione_visiva": "La pista inizia la suggestiva ascesa lungo il tracciato della strada estiva per Passo Stalle (Staller Sattel). Lo spazio visivo si dilata rivelando in lontananza il confine alpino italo-austriaco e la fitta rete escursionistica di collegamento.",
        "perche_tenerlo": "Documenta la formidabile vocazione transfrontaliera del comprensorio, ponendo Passo Stalle como ponte sciistico e geografico diretto verso l'Austria e il Parco degli Alti Tauri.",
        "confidenza_1_5": 5,
        "label_it": "Raccordo Passo Stalle – Collegamento Transfrontaliero",
        "tag_it": "Rete Transfrontaliera",
        "highlight_descrizione_visiva_it": "La pista inizia la suggestiva ascesa lungo il tracciato della strada estiva per Passo Stalle (Staller Sattel). Lo spazio visivo si dilata rivelando in lontananza il confine alpino italo-austriaco e la fitta rete escursionistica di collegamento.",
        "perche_tenerlo_it": "Documenta la formidabile vocazione transfrontaliera del comprensorio, ponendo Passo Stalle como ponte sciistico e geografico diretto verso l'Austria e il Parco degli Alti Tauri.",
        "label_de": "Verbindung Staller Sattel – Grenzüberschreitende Anbindung",
        "label_en": "Stalle Pass Connection – Cross-Border Link",
        "tag_de": "Grenzüberschreitendes Netzwerk",
        "tag_en": "Cross-Border Network",
        "highlight_descrizione_visiva_de": "Die Loipe beginnt den beeindruckenden Aufstieg entlang der Sommerstraße zum Staller Sattel. Der Blick weitet sich und offenbart in der Ferne die italienisch-österreichische Alpengrenze und das dichte Wanderwegenetz.",
        "highlight_descrizione_visiva_en": "The trail begins its evocative ascent along the summer road track to Stalle Pass (Staller Sattel). The visual space expands, revealing in the distance the Italo-Austrian alpine border and the dense network of connecting hiking trails.",
        "perche_tenerlo_de": "Dokumentiert die formidable grenzüberschreitende Ausrichtung des Gebiets und positioniert den Staller Sattel als direkte ski- und geografische Brücke nach Österreich und zum Nationalpark Hohe Tauern.",
        "perche_tenerlo_en": "Documents the formidable cross-border vocation of the region, positioning Stalle Pass as a direct skiing and geographical bridge towards Austria and the Hohe Tauern National Park."
      },
      {
        "segment_id": "L04-06",
        "start_sec": 185,
        "end_sec": 215,
        "duration_sec": 30,
        "label": "Momento Immersivo Apice all'Ombra delle Vette",
        "tag": "Momento Immersivo",
        "highlight_descrizione_visiva": "Inquadratura mozzafiato ad alta quota dove la pista si apre sull'infinito dell'orizzonte alpino transfrontaliero baciato dal sole invernale. Il silenzio della montagna e lo splendore dei ghiacciai creano un quadro di incomparabile bellezza.",
        "perche_tenerlo": "Unisce mirabilmente l'eccellenza della venue sportiva con la solennità della natura incontaminata e l'unione dei confini europei, siglando il culmine espressivo del video.",
        "confidenza_1_5": 5,
        "label_it": "Momento Immersivo Apice all'Ombra delle Vette",
        "tag_it": "Momento Immersivo",
        "highlight_descrizione_visiva_it": "Inquadratura mozzafiato ad alta quota dove la pista si apre sull'infinito dell'orizzonte alpino transfrontaliero baciato dal sole invernale. Il silenzio della montagna e lo splendore dei ghiacciai creano un quadro di incomparabile bellezza.",
        "perche_tenerlo_it": "Unisce mirabilmente l'eccellenza della venue sportiva con la solennità della natura incontaminata e l'unione dei confini europei, siglando il culmine espressivo del video.",
        "label_de": "Höhepunkt des immersiven Moments im Schatten der Gipfel",
        "label_en": "Pinnacle Immersive Moment in the Shadow of the Peaks",
        "tag_de": "Immersiver Moment",
        "tag_en": "Immersive Moment",
        "highlight_descrizione_visiva_de": "Atemberaubende Hochgebirgsaufnahme, wo sich die Loipe in die Unendlichkeit des grenzüberschreitenden, von der Wintersonne geküssten Alpenhorizonts öffnet. Die Stille der Berge und der Glanz der Gletscher schaffen ein Bild von unvergleichlicher Schönheit.",
        "highlight_descrizione_visiva_en": "Breathtaking high-altitude shot where the trail opens up to the endless cross-border alpine horizon kissed by the winter sun. The silence of the mountains and the splendor of the glaciers create a picture of incomparable beauty.",
        "perche_tenerlo_de": "Vereint auf wunderbare Weise die Exzellenz der Sportstätte mit der Erhabenheit der unberührten Natur und der Verbindung der europäischen Grenzen, und markiert den expressiven Höhepunkt des Videos.",
        "perche_tenerlo_en": "Admirably combines the excellence of the sports venue with the solemnity of untouched nature and the convergence of European borders, marking the expressive climax of the video."
      }
    ],
    "name_it": "Antholzertal / Anterselva – Biathlonzentrum & Antholzer See",
    "name_de": "Antholzertal / Anterselva – Biathlonzentrum & Antholzer See",
    "name_en": "Antholz Valley / Anterselva – Biathlon Centre & Lake Anterselva",
    "description_it": "STRADA B — Un percorso volto all'eccellenza sportiva, alla wilderness alpina e alle connessioni transfrontaliere. Il tracciato d'alta quota unisce l'iconica Südtirol Arena, venue olimpica dei Giochi Milano-Cortina 2026, con il maestoso scenario del Lago di Anterselva protetto dalle Vedrette di Ries e l'accesso al Passo Stalle confinante con l'Austria.",
    "description_de": "STRADA B — Ein Loipennetz, das sich der sportlichen Exzellenz, der alpinen Wildnis und grenzüberschreitenden Verbindungen widmet. Die Höhenloipe verbindet die ikonische Südtirol Arena, olympische Wettkampfstätte der Spiele Milano-Cortina 2026, mit der majestätischen Kulisse des Antholzer Sees, geschützt von der Rieserferner-Gruppe, und dem Zugang zum Staller Sattel an der Grenze zu Österreich.",
    "description_en": "ROUTE B — A trail dedicated to sporting excellence, alpine wilderness, and cross-border connections. This high-altitude track links the iconic Südtirol Arena, Olympic venue for the Milano-Cortina 2026 Games, with the majestic scenery of Lake Anterselva, protected by the Vedrette di Ries, and access to Stalle Pass, bordering Austria.",
    "subName_de": "Südtirol Arena → Antholzer See → Staller Sattel",
    "subName_en": "Südtirol Arena → Lake Anterselva → Stalle Pass",
    "pisteText_de": "Loipen der Südtirol Arena, Antholzer See Rundkurs und Verbindung zum Staller Sattel",
    "pisteText_en": "Südtirol Arena trails, Lake Anterselva loop, and connection to Stalle Pass",
    "openingGuarantee_de": "Die Südtirol Arena garantiert 20 km olympische Loipen mit technischem Schnee den ganzen Winter über. Dieselbe Wettkampfstätte wie bei den Olympischen Spielen Milano-Cortina 2026. Eröffnung ab 8. Dezember, IBU Weltcup-Standard.",
    "openingGuarantee_en": "The Südtirol Arena guarantees 20 km of Olympic trails with artificial snow throughout the winter. This is the same venue for the Milano-Cortina 2026 Olympic Games. Opening from December 8th, IBU World Cup standard.",
    "scenicDetails_de": "Von der olympischen Südtirol Arena (1.600 m) zum zugefrorenen Antholzer See im Naturpark Rieserferner-Ahrn, bis zum Staller Sattel (2.052 m) — das Tor nach Osttirol und zum Nationalpark Hohe Tauern. Das größte Schutzgebiet Europas.",
    "scenicDetails_en": "From the Olympic Südtirol Arena (1,600 m) to the frozen Lake Anterselva in the Vedrette di Ries-Aurina Nature Park, up to Stalle Pass (2,052 m) — the gateway to Austrian Tyrol and the Hohe Tauern National Park. Europe's largest protected area.",
    "gpxUrls": [
      "https://www.dolomititenero.it/gpx/antholz-see-biathlon.gpx"
    ]
  },
  {
    "id": "antholz-oberrasen",
    "prefix": "L03",
    "name": "Antholzertal / Anterselva – Oberrasen",
    "subName": "Valle di Anterselva – Loipe Oberrasen",
    "videoId": "EhGiPqWaWKw",
    "durationText": "07:43 (463s)",
    "videoTitle": "DolomitiNordicSki Anterselva Antholzertal Oberrasen oder Antholz Niedertal Sonnenloipe",
    "description": "STRADA A — Mappatura della pista di fondovalle Loipe Oberrasen a servizio della comunità e dei turisti. Un'analisi trasparente e basata su dati scientifici reali circa l'impatto climatico, i costi e l'efficacia delle soluzioni tecnologiche di Dolomiti NordicSki.",
    "pisteText": "Loipe Oberrasen - Fondovalle Valle di Anterselva",
    "openingGuarantee": "Anterselva garantisce la loipe grazie alla neve tecnica anche negli inverni più difficili. WS 2024/25: 56% neve artificiale, standard World Cup Biathlon mantenuti per l'intera stagione.",
    "scenicDetails": "Fondovalle dell'Antholzertal/Valle di Anterselva, porta d'accesso alla Südtirol Arena — impianto biathlon tra i più importanti al mondo. Paesaggio alpino autentico con storia millenaria: Ante Silvam, 'davanti alla foresta'.",
    "workNotes": "STRADA A — comunicazione trasparente clima. Dati reali DNS: 45,84% apertura WS24/25, 56% kunstschnee. Costo/km Anterselva: 13.330€ (più alto DNS per standard WC). Studio Aigner 2026: 930-1020L acqua / 5-6kWh energia per skier-day. CO₂ descrizione << CO₂ trasporto ospiti. Hotspot H03-01 deve contenere questi dati nella UI finale.",
    "isPlaceholder": false,
    "hotspots": [
      {
        "id": "H03-01",
        "name": "Neve artificiale DNS – Come funziona",
        "trigger_sec": 115,
        "panoee_url": "https://tour.panoee.net/69ef3576ba256043224ff72a",
        "infoText": "WS 2024/25 — solo 45,84% delle loipe aperte, 56% neve artificiale. Costo produzione Anterselva: ~13.330€/km (standard World Cup). Acqua: ~930-1.020 L per skier-day. Energia: 5-6 kWh per skier-day. CO₂ produzione: 120-1.230g per skier-day vs 50-75% emissioni totali dalla sola andata-ritorno casa-piste. Fonte: Aigner, Mayer, Steiger 2026 + DNS Statusbericht 2024/25.",
        "name_it": "Neve artificiale DNS – Come funziona",
        "infoText_it": "WS 2024/25 — solo 45,84% delle loipe aperte, 56% neve artificiale. Costo produzione Anterselva: ~13.330€/km (standard World Cup). Acqua: ~930-1.020 L per skier-day. Energia: 5-6 kWh per skier-day. CO₂ produzione: 120-1.230g per skier-day vs 50-75% emissioni totali dalla sola andata-ritorno casa-piste. Fonte: Aigner, Mayer, Steiger 2026 + DNS Statusbericht 2024/25.",
        "name_de": "Kunstschnee DNS – Wie es funktioniert",
        "name_en": "Artificial Snow DNS – How it Works",
        "infoText_de": "WS 2024/25 — nur 45,84% der Loipen geöffnet, 56% Kunstschnee. Produktionskosten Antholz: ~13.330€/km (Weltcup-Standard). Wasser: ~930-1.020 L pro Skifahrer-Tag. Energie: 5-6 kWh pro Skifahrer-Tag. CO₂-Produktion: 120-1.230g pro Skifahrer-Tag gegenüber 50-75% der Gesamtemissionen allein durch die Hin- und Rückfahrt von Zuhause zur Loipe. Quelle: Aigner, Mayer, Steiger 2026 + DNS Statusbericht 2024/25.",
        "infoText_en": "WS 2024/25 — only 45.84% of the trails open, 56% artificial snow. Production cost Anterselva: ~13,330€/km (World Cup standard). Water: ~930-1,020 L per skier-day. Energy: 5-6 kWh per skier-day. CO₂ production: 120-1,230g per skier-day vs 50-75% of total emissions from home-to-trail round trip alone. Source: Aigner, Mayer, Steiger 2026 + DNS Status Report 2024/25."
      },
      {
        "id": "H03-02",
        "name": "Anterselva / Ante Silvam – storia della valle",
        "trigger_sec": 195,
        "panoee_url": "https://tour.panoee.net/69ef3576ba256043224ff72a",
        "name_it": "Anterselva / Ante Silvam – storia della valle",
        "name_de": "Anterselva / Ante Silvam – Geschichte des Tals",
        "name_en": "Anterselva / Ante Silvam – History of the Valley"
      },
      {
        "id": "H03-03",
        "name": "Verso il Biathlonzentrum Südtirol Arena",
        "trigger_sec": 325,
        "panoee_url": "https://tour.panoee.net/69ef3576ba256043224ff72a",
        "name_it": "Verso il Biathlonzentrum Südtirol Arena",
        "name_de": "Richtung Biathlonzentrum Südtirol Arena",
        "name_en": "Towards the Biathlonzentrum Südtirol Arena"
      }
    ],
    "segments": [
      {
        "segment_id": "L03-01",
        "start_sec": 45,
        "end_sec": 75,
        "duration_sec": 30,
        "label": "Realtà Climatica e Margini della Valle",
        "tag": "Cambiamento Climatico",
        "highlight_descrizione_visiva": "Inquadratura ravvicinata del piano pista dove la coltre nevosa appare sottile e delimitata, con lembi di terra, erba secca e arbusti che emergono vistosamente ai bordi del tracciato, testimoniando un inverno mite a fondovalle.",
        "perche_tenerlo": "Implementa la strategia di comunicazione trasparente (Strada A) voluta dal progetto Interreg, affrontando apertamente la sfida del riscaldamento globale a bassa quota.",
        "confidenza_1_5": 5,
        "label_it": "Realtà Climatica e Margini della Valle",
        "tag_it": "Cambiamento Climatico",
        "highlight_descrizione_visiva_it": "Inquadratura ravvicinata del piano pista dove la coltre nevosa appare sottile e delimitata, con lembi di terra, erba secca e arbusti che emergono vistosamente ai bordi del tracciato, testimoniando un inverno mite a fondovalle.",
        "perche_tenerlo_it": "Implementa la strategia di comunicazione trasparente (Strada A) voluta dal progetto Interreg, affrontando apertamente la sfida del riscaldamento globale a bassa quota.",
        "label_de": "Klimarealität und Talränder",
        "label_en": "Climatic Reality and Valley Edges",
        "tag_de": "Klimawandel",
        "tag_en": "Climate Change",
        "highlight_descrizione_visiva_de": "Nahaufnahme des Loipenprofils, wo die Schneedecke dünn und begrenzt erscheint, mit deutlich sichtbaren Erdflecken, trockenem Gras und Sträuchern an den Rändern der Loipe, die auf einen milden Winter im Talboden hinweisen.",
        "highlight_descrizione_visiva_en": "Close-up shot of the trail surface where the snow cover appears thin and confined, with patches of earth, dry grass, and shrubs conspicuously emerging at the edges of the track, indicating a mild winter on the valley floor.",
        "perche_tenerlo_de": "Implementiert die vom Interreg-Projekt gewünschte transparente Kommunikationsstrategie (Strada A) und thematisiert offen die Herausforderung der globalen Erwärmung in tieferen Lagen.",
        "perche_tenerlo_en": "Implements the transparent communication strategy (Strada A) desired by the Interreg project, openly addressing the challenge of global warming at lower altitudes."
      },
      {
        "segment_id": "L03-02",
        "start_sec": 105,
        "end_sec": 135,
        "duration_sec": 30,
        "label": "Risposta Tecnica e Innevamento Programmato",
        "tag": "Tecnologia e Adattamento",
        "highlight_descrizione_visiva": "La pista si snoda rettilinea e spiccatamente bianca, preparata ad arte tramite generatori di neve e cannoni dislocati lungo il percorso. L'innevamento programmato contrasta nettamente con i prati circostanti privi di neve naturale.",
        "perche_tenerlo": "Dimostra l'impegno ingegneristico e l'alto livello tecnologico di Dolomiti NordicSki nel garantire la continuità sciabile con standard qualitativi d'eccellenza anche in condizioni termiche sfavorevoli.",
        "confidenza_1_5": 5,
        "label_it": "Risposta Tecnica e Innevamento Programmato",
        "tag_it": "Tecnologia e Adattamento",
        "highlight_descrizione_visiva_it": "La pista si snoda rettilinea e spiccatamente bianca, preparata ad arte tramite generatori di neve e cannoni dislocati lungo il percorso. L'innevamento programmato contrasta nettamente con i prati circostanti privi di neve naturale.",
        "perche_tenerlo_it": "Dimostra l'impegno ingegneristico e l'alto livello tecnologico di Dolomiti NordicSki nel garantire la continuità sciabile con standard qualitativi d'eccellenza anche in condizioni termiche sfavorevoli.",
        "label_de": "Technische Antwort und Beschneiung",
        "label_en": "Technical Response and Planned Snowmaking",
        "tag_de": "Technologie und Anpassung",
        "tag_en": "Technology and Adaptation",
        "highlight_descrizione_visiva_de": "Die Loipe verläuft geradlinig und auffallend weiß, kunstvoll präpariert durch Schneekanonen und -erzeuger entlang der Strecke. Die technische Beschneiung steht in deutlichem Kontrast zu den umliegenden, schneefreien Wiesen.",
        "highlight_descrizione_visiva_en": "The trail winds straight and strikingly white, artfully prepared using snow generators and cannons positioned along the route. The planned snowmaking sharply contrasts with the surrounding meadows devoid of natural snow.",
        "perche_tenerlo_de": "Demonstriert das technische Engagement und das hohe technologische Niveau von Dolomiti NordicSki, um die Skibarkeit mit exzellenten Qualitätsstandards auch unter ungünstigen thermischen Bedingungen zu gewährleisten.",
        "perche_tenerlo_en": "Demonstrates the engineering commitment and high technological level of Dolomiti NordicSki in ensuring skiability with excellent quality standards even under unfavorable thermal conditions."
      },
      {
        "segment_id": "L03-03",
        "start_sec": 185,
        "end_sec": 215,
        "duration_sec": 30,
        "label": "Ante Silvam - Origini Millenarie della Valle",
        "tag": "Storia e Territorio",
        "highlight_descrizione_visiva": "Sguardo panoramico che attraversa la fitta abetaia storica e lambisce masi centenari e piccoli insediamenti rurali in legno che sorgono ai margini della foresta, richiamando l'antico toponimo medievale 'Ante Silvam'.",
        "perche_tenerlo": "Sottolinea la ricchezza storica e la profonda identità culturale dell'Antholzertal, arricchendo il tracciato di sci di fondo con una suggestiva dimensione storico-antropologica.",
        "confidenza_1_5": 5,
        "label_it": "Ante Silvam - Origini Millenarie della Valle",
        "tag_it": "Storia e Territorio",
        "highlight_descrizione_visiva_it": "Sguardo panoramico che attraversa la fitta abetaia storica e lambisce masi centenari e piccoli insediamenti rurali in legno che sorgono ai margini della foresta, richiamando l'antico toponimo medievale 'Ante Silvam'.",
        "perche_tenerlo_it": "Sottolinea la ricchezza storica e la profonda identità culturale dell'Antholzertal, arricchendo il tracciato di sci di fondo con una suggestiva dimensione storico-antropologica.",
        "label_de": "Ante Silvam - Jahrtausendalte Ursprünge des Tals",
        "label_en": "Ante Silvam - Millennial Origins of the Valley",
        "tag_de": "Geschichte und Region",
        "tag_en": "History and Territory",
        "highlight_descrizione_visiva_de": "Panoramischer Blick, der den dichten historischen Fichtenwald durchquert und an jahrhundertealten Bauernhöfen sowie kleinen ländlichen Holzsiedlungen am Waldrand vorbeiführt, die an den alten mittelalterlichen Ortsnamen 'Ante Silvam' erinnern.",
        "highlight_descrizione_visiva_en": "Panoramic view that spans the dense historic spruce forest and touches upon centuries-old farmhouses and small wooden rural settlements emerging at the forest's edge, recalling the ancient medieval place name 'Ante Silvam'.",
        "perche_tenerlo_de": "Unterstreicht den historischen Reichtum und die tiefe kulturelle Identität des Antholzertals und bereichert die Langlaufloipe mit einer eindrucksvollen historisch-anthropologischen Dimension.",
        "perche_tenerlo_en": "Highlights the historical richness and deep cultural identity of the Antholz Valley, enriching the cross-country ski trail with a captivating historical-anthropological dimension."
      },
      {
        "segment_id": "L03-04",
        "start_sec": 235,
        "end_sec": 265,
        "duration_sec": 30,
        "label": "La Loipe Quotidiana e Comunità Residente",
        "tag": "Comunità locale",
        "highlight_descrizione_visiva": "Sullo sfondo si scorgono residenti della valle, famiglie e bambini che praticano sci di fondo a ritmo rilassato. La pista si integra armonicamente nel paesaggio vissuto della vallata, a servizio del benessere quotidiano della popolazione locale.",
        "perche_tenerlo": "Rappresenta la loipe come un bene comune di aggregazione sociale e di salute pubblica per la comunità residente, superando la sola dimension turistica.",
        "confidenza_1_5": 5,
        "label_it": "La Loipe Quotidiana e Comunità Residente",
        "tag_it": "Comunità locale",
        "highlight_descrizione_visiva_it": "Sullo sfondo si scorgono residenti della valle, famiglie e bambini che praticano sci di fondo a ritmo rilassato. La pista si integra armonicamente nel paesaggio vissuto della vallata, a servizio del benessere quotidiano della popolazione locale.",
        "perche_tenerlo_it": "Rappresenta la loipe come un bene comune di aggregazione sociale e di salute pubblica per la comunità residente, superando la sola dimension turistica.",
        "label_de": "Die tägliche Loipe und die ansässige Gemeinschaft",
        "label_en": "The Daily Trail and Resident Community",
        "tag_de": "Lokale Gemeinschaft",
        "tag_en": "Local Community",
        "highlight_descrizione_visiva_de": "Im Hintergrund sind Talbewohner, Familien und Kinder zu sehen, die entspannt Langlauf betreiben. Die Loipe fügt sich harmonisch in die belebte Landschaft des Tals ein und dient dem täglichen Wohlbefinden der lokalen Bevölkerung.",
        "highlight_descrizione_visiva_en": "In the background, valley residents, families, and children are seen cross-country skiing at a relaxed pace. The trail harmoniously integrates into the lived landscape of the valley, serving the daily well-being of the local population.",
        "perche_tenerlo_de": "Stellt die Loipe als ein Gemeingut der sozialen Zusammenkunft und der öffentlichen Gesundheit für die ansässige Gemeinschaft dar, das über die rein touristische Dimension hinausgeht.",
        "perche_tenerlo_en": "Presents the trail as a public good for social gathering and public health for the resident community, extending beyond mere tourism."
      },
      {
        "segment_id": "L03-05",
        "start_sec": 315,
        "end_sec": 345,
        "duration_sec": 30,
        "label": "La Porta d'Accesso al Biathlon Mondiale",
        "tag": "Porta della Südtirol Arena",
        "highlight_descrizione_visiva": "La telecamera inquadra i cartelli indicatori stradali e la segnaletica sportiva ufficiale che indica la direzione per la Südtirol Arena e il centro biathlon, mentre il tracciato si raccorda con l'infrastruttura di collegamento verso lo stadio di fama mondiale.",
        "perche_tenerlo": "Evidenzia il legame strategico tra la pista ricreativa di fondovalle di Oberrasen e il tempio mondiale del biathlon di Anterselva, accrescendo il fascino sportivo della località.",
        "confidenza_1_5": 5,
        "label_it": "La Porta d'Accesso al Biathlon Mondiale",
        "tag_it": "Porta della Südtirol Arena",
        "highlight_descrizione_visiva_it": "La telecamera inquadra i cartelli indicatori stradali e la segnaletica sportiva ufficiale che indica la direzione per la Südtirol Arena e il centro biathlon, mentre il tracciato si raccorda con l'infrastruttura di collegamento verso lo stadio di fama mondiale.",
        "perche_tenerlo_it": "Evidenzia il legame strategico tra la pista ricreativa di fondovalle di Oberrasen e il tempio mondiale del biathlon di Anterselva, accrescendo il fascino sportivo della località.",
        "label_de": "Das Tor zum Biathlon-Weltgeschehen",
        "label_en": "The Gateway to World Biathlon",
        "tag_de": "Tor zur Südtirol Arena",
        "tag_en": "Gateway to the Südtirol Arena",
        "highlight_descrizione_visiva_de": "Die Kamera erfasst die Straßenwegweiser und die offizielle Sportbeschilderung, die die Richtung zur Südtirol Arena und zum Biathlonzentrum anzeigen, während sich die Loipe mit der Verbindungsinfrastruktur zum weltberühmten Stadion verbindet.",
        "highlight_descrizione_visiva_en": "The camera frames the road signs and official sports signage indicating the direction to the Südtirol Arena and the biathlon center, while the trail connects with the linking infrastructure towards the world-renowned stadium.",
        "perche_tenerlo_de": "Hebt die strategische Verbindung zwischen der Freizeitsportloipe im Talboden von Oberrasen und dem weltweiten Biathlon-Tempel von Antholz hervor, wodurch die sportliche Anziehungskraft des Ortes gesteigert wird.",
        "perche_tenerlo_en": "Highlights the strategic link between the recreational valley trail of Oberrasen and the global biathlon mecca of Anterselva, enhancing the sporting appeal of the location."
      },
      {
        "segment_id": "L03-06",
        "start_sec": 395,
        "end_sec": 425,
        "duration_sec": 30,
        "label": "Silenzio e Ampiezza dell'Antholzertal",
        "tag": "Momento Immersivo",
        "highlight_descrizione_visiva": "Il sole al tramonto illumina le maestose cime innevate che coronano la testata della Valle di Anterselva. La pista scorre sinuosa e pulita sotto una luce radente e suggestiva, trasmettendo un profondo senso di pace e totale immersione alpina.",
        "perche_tenerlo": "Costituisce il momento di massima suggestione lirica ed estetica del video, perfetto come richiamo emozionale per lo spettatore e come frame manifesto della valle.",
        "confidenza_1_5": 5,
        "label_it": "Silenzio e Ampiezza dell'Antholzertal",
        "tag_it": "Momento Immersivo",
        "highlight_descrizione_visiva_it": "Il sole al tramonto illumina le maestose cime innevate che coronano la testata della Valle di Anterselva. La pista scorre sinuosa e pulita sotto una luce radente e suggestiva, trasmettendo un profondo senso di pace e totale immersione alpina.",
        "perche_tenerlo_it": "Costituisce il momento di massima suggestione lirica ed estetica del video, perfetto come richiamo emozionale per lo spettatore e come frame manifesto della valle.",
        "label_de": "Stille und Weite des Antholzertals",
        "label_en": "Silence and Expanse of the Antholz Valley",
        "tag_de": "Immersiver Moment",
        "tag_en": "Immersive Moment",
        "highlight_descrizione_visiva_de": "Die untergehende Sonne beleuchtet die majestätischen, schneebedeckten Gipfel, die den Talschluss des Antholzertals krönen. Die Loipe schlängelt sich geschmeidig und makellos unter einem streifenden, stimmungsvollen Licht dahin und vermittelt ein tiefes Gefühl von Frieden und vollständigem Eintauchen in die Alpenwelt.",
        "highlight_descrizione_visiva_en": "The setting sun illuminates the majestic, snow-capped peaks crowning the head of the Anterselva Valley. The trail flows winding and clean under a soft, evocative light, conveying a profound sense of peace and total alpine immersion.",
        "perche_tenerlo_de": "Bildet den Höhepunkt der lyrischen und ästhetischen Anziehungskraft des Videos, perfekt als emotionaler Anreiz für den Zuschauer und als repräsentatives Bild des Tals.",
        "perche_tenerlo_en": "Constitutes the moment of maximum lyrical and aesthetic suggestion of the video, perfect as an emotional draw for the viewer and as a key visual of the valley."
      }
    ],
    "name_it": "Antholzertal / Anterselva – Oberrasen",
    "name_de": "Antholzertal / Anterselva – Oberrasen",
    "name_en": "Antholzertal / Anterselva – Oberrasen",
    "description_it": "STRADA A — Mappatura della pista di fondovalle Loipe Oberrasen a servizio della comunità e dei turisti. Un'analisi trasparente e basata su dati scientifici reali circa l'impatto climatico, i costi e l'efficacia delle soluzioni tecnologiche di Dolomiti NordicSki.",
    "description_de": "STRADA A — Kartierung der Tal-Loipe Oberrasen zum Nutzen der Bevölkerung und der Touristen. Eine transparente Analyse, basierend auf realen wissenschaftlichen Daten über die Klimaauswirkungen, Kosten und Wirksamkeit der technologischen Lösungen von Dolomiti NordicSki.",
    "description_en": "STRADA A — Mapping of the Oberrasen valley cross-country ski trail, serving both the local community and tourists. A transparent analysis, based on real scientific data, regarding the climatic impact, costs, and effectiveness of Dolomiti NordicSki's technological solutions.",
    "gpxUrls": [
      "https://www.dolomititenero.it/gpx/antholz-oberrasen.gpx"
    ]
  },
  {
    "id": "ahrntal-rein",
    "prefix": "L06",
    "name": "Ahrntal / Valle Aurina – Rein in Taufers / Riva di Tures",
    "subName": "Centro Fondo & Biathlon Rein → Valle laterale → Skiworld Ahrntal",
    "videoId": "tIV4WiX0t2c",
    "durationText": "08:29 (509s)",
    "videoTitle": "DolomitiNordicSki ValleAurina Ahrntal Kasern Sonnenloipe Kasern",
    "description": "STRADA A — Analisi del tracciato d'alta quota a Rein in Taufers (1.600 m slm). Un percorso che illustra con onestà e trasparenza scientifica la sfida del riscaldamento globale in media montagna, valorizzando la ricchezza delle risposte strutturali e di sostenibilità della Valle Aurina.",
    "pisteText": "Piste del Centro Fondo Rein: Loipe Angerer, Loipe Bach e Loipe Gasteiger",
    "openingGuarantee": "Centro Fondo Rein aperto da dicembre con neve naturale ad alta percentuale — 1.600 m slm garantisce condizioni eccellenti nelle stagioni normali. In inverni difficili (come WS 2024/25) la sfida è reale: la Valle Aurina risponde con qualità del territorio e certificazioni di sostenibilità, non solo con neve artificiale. Accesso diretto con bus pubblico da Brunico.",
    "scenicDetails": "Conca valliva aperta a 1.600 m slm, ai piedi dell'Hochgall e del Schneebiger Nock. 15 km di loipe in paesaggio alpino autentico, con poligono biathlon e scuola guidata da ex nazionale italiana. Valle Aurina: GSTC + Marchio SA Livello 3.",
    "workNotes": "STRADA A con eccellenza locale. Dati DNS WS24/25: Ahrntal 100% km aperti, 9% kunstschnee (dato aggregato — Rein in stagioni difficili vende meno). Onestà narrativa: vulnerabilità climatica a bassa quota confermata dalle vendite, risposta è strutturale/territoriale. Centro Fondo: bar + noleggio + scuola + poligono biathlon. Barbara Ertl: nome e volto reale, ex nazionale IT biathlon. H06-01 è l'hotspot più importante: racconta il centro completo come infrastruttura sportiva comunitaria. Connessione con Kasern (prossima pista): stessa valle, quota più alta, neve più garantita — gradiente altitudinale come narrazione climatica concreta e onesta.",
    "isPlaceholder": false,
    "hotspots": [
      {
        "id": "H06-01",
        "name": "Centro Fondo & Biathlon Rein – sport di valle",
        "trigger_sec": 15,
        "panoee_url": "https://tour.panoee.net/69ef34fcba25609f794ff6ed",
        "infoText": "• Centro Fondo Rein in Taufers / Riva di Tures a 1.600 m slm — nel cuore della Valle Aurina\n• Servizi completi: bar, noleggio sci, scuola sci fondo (tecnica classica e skating), spogliatoi, toilette\n• POLIGONO BIATHLON: tiro su bersagli a 50 m — sia per atleti che per turisti e famiglie\n• Scuola Sci Rieserferner: istruttori diplomati, lezioni private e di gruppo\n• Barbara Ertl: ex biathleta della squadra nazionale italiana, tra le tiratrici più precise della sua generazione — guida le sessioni biathlon per ospiti e appassionati\n• Sessione prova biathlon: 2 ore, anche senza sci, dai 12 anni, 8€ (5€ con HolidayPass)\n• 15 km di loipe di ogni livello: classico e skating ai piedi dell'Hochgall\n• Connessione DNS: parte della rete Dolomiti NordicSki con biglietto settimanale",
        "name_it": "Centro Fondo & Biathlon Rein – sport di valle",
        "infoText_it": "• Centro Fondo Rein in Taufers / Riva di Tures a 1.600 m slm — nel cuore della Valle Aurina\n• Servizi completi: bar, noleggio sci, scuola sci fondo (tecnica classica e skating), spogliatoi, toilette\n• POLIGONO BIATHLON: tiro su bersagli a 50 m — sia per atleti che per turisti e famiglie\n• Scuola Sci Rieserferner: istruttori diplomati, lezioni private e di gruppo\n• Barbara Ertl: ex biathleta della squadra nazionale italiana, tra le tiratrici più precise della sua generazione — guida le sessioni biathlon per ospiti e appassionati\n• Sessione prova biathlon: 2 ore, anche senza sci, dai 12 anni, 8€ (5€ con HolidayPass)\n• 15 km di loipe di ogni livello: classico e skating ai piedi dell'Hochgall\n• Connessione DNS: parte della rete Dolomiti NordicSki con biglietto settimanale",
        "name_de": "Langlauf- & Biathlonzentrum Rein – Tal-Sport",
        "name_en": "Rein Cross-Country & Biathlon Center – Valley Sports",
        "infoText_de": "• Langlaufzentrum Rein in Taufers / Riva di Tures auf 1.600 m ü.d.M. — im Herzen des Ahrntals\n• Umfassende Dienstleistungen: Bar, Skiverleih, Langlaufschule (klassische Technik und Skating), Umkleideräume, Toiletten\n• BIATHLONZENTRUM: Schießen auf 50-m-Ziele — sowohl für Athleten als auch für Touristen und Familien\n• Skischule Rieserferner: ausgebildete Instruktoren, Privat- und Gruppenunterricht\n• Barbara Ertl: ehemalige Biathletin des italienischen Nationalteams, eine der präzisesten Schützinnen ihrer Generation — leitet Biathlon-Sessions für Gäste und Liebhaber\n• Biathlon-Probeeinheit: 2 Stunden, auch ohne Ski, ab 12 Jahren, 8€ (5€ mit HolidayPass)\n• 15 km Loipen aller Schwierigkeitsgrade: Klassik und Skating am Fuße des Hochgall\n• DNS-Anbindung: Teil des Dolomiti NordicSki Netzwerks mit Wochenkarte",
        "infoText_en": "• Rein Cross-Country Center in Taufers / Riva di Tures at 1,600 m a.s.l. — in the heart of the Ahrntal Valley\n• Full services: bar, ski rental, cross-country ski school (classic and skating techniques), changing rooms, restrooms\n• BIATHLON RANGE: shooting at 50 m targets — for athletes as well as tourists and families\n• Rieserferner Ski School: certified instructors, private and group lessons\n• Barbara Ertl: former biathlete of the Italian national team, among the most accurate shooters of her generation — guides biathlon sessions for guests and enthusiasts\n• Biathlon trial session: 2 hours, even without skis, from 12 years old, €8 (€5 with HolidayPass)\n• 15 km of trails of all levels: classic and skating at the foot of Hochgall\n• DNS connection: part of the Dolomiti NordicSki network with a weekly ticket"
      },
      {
        "id": "H06-02",
        "name": "Valle Aurina – Sostenibilità strutturale",
        "trigger_sec": 110,
        "panoee_url": "https://tour.panoee.net/69ef34fcba25609f794ff6ed",
        "infoText": "• Certificazione GSTC (Global Sustainable Tourism Council) — riconoscimento internazionale\n• Marchio Sostenibilità Alto Adige – Livello 3 (massimo livello provinciale)\n• Programma ComuneClima: politica energetica certificata, sviluppata con Energy Team interno del Comune di Valle Aurina\n• 80 cime oltre i 3.000 m: biodiversità alpina eccezionale, ecosistema integro\n• Valle tra 1.000 e 3.500 m di altitudine: gradiente completo da fondovalle a ghiacciaio\n• WS 2024/25: Valle Aurina tra i dati migliori DNS — alta percentuale di neve naturale\n• Il territorio funciona meglio dove la quota garantisce neve naturale: Kasern/Casere e Rein d'alta stagione vs fondovalle vulnerabile",
        "name_it": "Valle Aurina – Sostenibilità strutturale",
        "infoText_it": "• Certificazione GSTC (Global Sustainable Tourism Council) — riconoscimento internazionale\n• Marchio Sostenibilità Alto Adige – Livello 3 (massimo livello provinciale)\n• Programma ComuneClima: politica energetica certificata, sviluppata con Energy Team interno del Comune di Valle Aurina\n• 80 cime oltre i 3.000 m: biodiversità alpina eccezionale, ecosistema integro\n• Valle tra 1.000 e 3.500 m di altitudine: gradiente completo da fondovalle a ghiacciaio\n• WS 2024/25: Valle Aurina tra i dati migliori DNS — alta percentuale di neve naturale\n• Il territorio funciona meglio dove la quota garantisce neve naturale: Kasern/Casere e Rein d'alta stagione vs fondovalle vulnerabile",
        "name_de": "Ahrntal – Strukturelle Nachhaltigkeit",
        "name_en": "Ahrntal Valley – Structural Sustainability",
        "infoText_de": "• GSTC-Zertifizierung (Global Sustainable Tourism Council) — internationale Anerkennung\n• Südtiroler Nachhaltigkeitssiegel – Stufe 3 (höchste Landesstufe)\n• KlimaGemeinde-Programm: zertifizierte Energiepolitik, entwickelt mit dem internen Energieteam der Gemeinde Ahrntal\n• 80 Gipfel über 3.000 m: außergewöhnliche alpine Biodiversität, intaktes Ökosystem\n• Tal zwischen 1.000 und 3.500 m Höhe: vollständiger Gradient vom Talboden bis zum Gletscher\n• WS 2024/25: Ahrntal unter den besten DNS-Daten — hoher Anteil an Naturschnee\n• Das Gebiet funktioniert besser, wo die Höhe Naturschnee garantiert: Kasern/Casere und Rein in der Hochsaison vs. anfälliger Talboden",
        "infoText_en": "• GSTC Certification (Global Sustainable Tourism Council) — international recognition\n• South Tyrolean Sustainability Label – Level 3 (highest provincial level)\n• ClimateCommunity Program: certified energy policy, developed with the internal Energy Team of the Ahrntal Municipality\n• 80 peaks over 3,000 m: exceptional alpine biodiversity, intact ecosystem\n• Valley between 1,000 and 3,500 m altitude: complete gradient from valley floor to glacier\n• WS 2024/25: Ahrntal Valley among the best DNS data — high percentage of natural snow\n• The area performs best where altitude guarantees natural snow: Kasern/Casere and Rein in high season vs. vulnerable valley floor"
      },
      {
        "id": "H06-03",
        "name": "Arriva senza auto – GuestPass & Taste Ahrntal",
        "trigger_sec": 185,
        "panoee_url": "https://tour.panoee.net/69ef34fcba25609f794ff6ed",
        "infoText": "• Bus linea 450 da Brunico (stazione FS) fino a Campo Tures, poi linea 452 fino a fermata 'Rein, Unterstatt' — 3 min a piedi\n• Treno Val Pusteria: collegamenti da Monaco, Innsbruck, Lienz, Fortezza, Bolzano\n• GuestPass: trasporto pubblico gratuito su tutto l'Alto Adige per gli ospiti\n• Taste Ahrntal (dal 2026): chi arriva con treno o autobus riceve box gastronomica con prodotti locali — mobilità premiata\n• Nuovo treno Val Pusteria 'NonStop' in costruzione: 15 min più veloce, senza cambio\n• Accesso senza auto = meno CO₂, più valle",
        "name_it": "Arriva senza auto – GuestPass & Taste Ahrntal",
        "infoText_it": "• Bus linea 450 da Brunico (stazione FS) fino a Campo Tures, poi linea 452 fino a fermata 'Rein, Unterstatt' — 3 min a piedi\n• Treno Val Pusteria: collegamenti da Monaco, Innsbruck, Lienz, Fortezza, Bolzano\n• GuestPass: trasporto pubblico gratuito su tutto l'Alto Adige per gli ospiti\n• Taste Ahrntal (dal 2026): chi arriva con treno o autobus riceve box gastronomica con prodotti locali — mobilità premiata\n• Nuovo treno Val Pusteria 'NonStop' in costruzione: 15 min più veloce, senza cambio\n• Accesso senza auto = meno CO₂, più valle",
        "name_de": "Anreise ohne Auto – GuestPass & Taste Ahrntal",
        "name_en": "Arrive without a car – GuestPass & Taste Ahrntal",
        "infoText_de": "• Buslinie 450 von Bruneck (Bahnhof) nach Sand in Taufers, dann Linie 452 bis zur Haltestelle 'Rein, Unterstatt' — 3 Min. zu Fuß\n• Pustertal Bahn: Verbindungen von München, Innsbruck, Lienz, Franzensfeste, Bozen\n• GuestPass: kostenlose öffentliche Verkehrsmittel in ganz Südtirol für Gäste\n• Taste Ahrntal (ab 2026): Wer mit Zug oder Bus anreist, erhält eine Genussbox mit lokalen Produkten — belohnte Mobilität\n• Neue Pustertal Bahn 'NonStop' im Bau: 15 Min. schneller, ohne Umsteigen\n• Autofreie Anreise = weniger CO₂, mehr Tal",
        "infoText_en": "• Bus line 450 from Bruneck (train station) to Sand in Taufers, then line 452 to 'Rein, Unterstatt' stop — 3 min walk\n• Pustertal Train: connections from Munich, Innsbruck, Lienz, Franzensfeste, Bolzano\n• GuestPass: free public transport throughout South Tyrol for guests\n• Taste Ahrntal (from 2026): Those arriving by train or bus receive a gourmet box with local products — rewarded mobility\n• New Pustertal 'NonStop' train under construction: 15 min faster, without changes\n• Car-free access = less CO₂, more valley"
      },
      {
        "id": "H06-04",
        "name": "Skiworld Ahrntal – Una valle, quattro stagioni",
        "trigger_sec": 260,
        "panoee_url": "https://tour.panoee.net/69ef34fcba25609f794ff6ed",
        "infoText": "• Skiworld Ahrntal: Speikboden + Klausberg — sci alpino nella stessa valle del fondo\n• 4 km piste da sci alpino a Rein (1.583–1.835 m), 2 impianti — comprensorio locale integrato\n• Estate: cabinovie aperte illimitate maggio–giugno per escursionismo e MTB\n• La Valle Aurina in estate: acquapark, Dinoland, vie ferrate, rifugi alpini, speleoterapia a Predoi (Casere)\n• Stesso filo narrativo Toblach/Nordic Arena: infrastruttura che funziona in tutte le stagioni\n• Quattro centri fondo nella stessa valle: Kasern, Rein, Weißenbach, Mühlwald — ognuno con carattere proprio",
        "name_it": "Skiworld Ahrntal – Una valle, quattro stagioni",
        "infoText_it": "• Skiworld Ahrntal: Speikboden + Klausberg — sci alpino nella stessa valle del fondo\n• 4 km piste da sci alpino a Rein (1.583–1.835 m), 2 impianti — comprensorio locale integrato\n• Estate: cabinovie aperte illimitate maggio–giugno per escursionismo e MTB\n• La Valle Aurina in estate: acquapark, Dinoland, vie ferrate, rifugi alpini, speleoterapia a Predoi (Casere)\n• Stesso filo narrativo Toblach/Nordic Arena: infrastruttura che funziona in tutte le stagioni\n• Quattro centri fondo nella stessa valle: Kasern, Rein, Weißenbach, Mühlwald — ognuno con carattere proprio",
        "name_de": "Skiworld Ahrntal – Ein Tal, vier Jahreszeiten",
        "name_en": "Skiworld Ahrntal – One Valley, Four Seasons",
        "infoText_de": "• Skiworld Ahrntal: Speikboden + Klausberg — alpiner Skilauf im selben Tal wie der Langlauf\n• 4 km Skipisten in Rein (1.583–1.835 m), 2 Anlagen — integriertes lokales Skigebiet\n• Sommer: unbegrenzt geöffnete Gondelbahnen Mai–Juni für Wanderungen und MTB\n• Das Ahrntal im Sommer: Aquapark, Dinoland, Klettersteige, Almhütten, Speläotherapie in Prettau (Kasern)\n• Gleicher narrativer Faden wie Toblach/Nordic Arena: Infrastruktur, die zu jeder Jahreszeit funktioniert\n• Vier Langlaufzentren im selben Tal: Kasern, Rein, Weißenbach, Mühlwald — jedes mit eigenem Charakter",
        "infoText_en": "• Skiworld Ahrntal: Speikboden + Klausberg — alpine skiing in the same valley as cross-country skiing\n• 4 km of alpine ski slopes in Rein (1,583–1,835 m), 2 lifts — integrated local ski area\n• Summer: unlimited gondola lifts open May–June for hiking and MTB\n• The Ahrntal Valley in summer: aqua park, Dinoland, via ferratas, alpine huts, speleotherapy in Predoi (Kasern)\n• Same narrative as Toblach/Nordic Arena: infrastructure that functions in all seasons\n• Four cross-country centers in the same valley: Kasern, Rein, Weißenbach, Mühlwald — each with its own character"
      }
    ],
    "segments": [
      {
        "segment_id": "L06-01",
        "start_sec": 15,
        "end_sec": 45,
        "duration_sec": 30,
        "label": "Centro Fondo Rein e la Cultura del Biathlon",
        "tag": "Biathlon Quotidiano",
        "highlight_descrizione_visiva": "La telecamera inquadra le strutture accoglienti del Centro Fondo Rein, comprensivo di noleggio, scuola di sci ed il poligono biathlon dove gli appassionati locali si cimentano nel tiro a segno a 50 metri.",
        "perche_tenerlo": "Mostra come l'unione di sci di fondo e biathlon sia parte integrante della cultura quotidiana della valle, offrendo un'infrastruttura completa a misura di cittadino e ospite.",
        "confidenza_1_5": 5,
        "label_it": "Centro Fondo Rein e la Cultura del Biathlon",
        "tag_it": "Biathlon Quotidiano",
        "highlight_descrizione_visiva_it": "La telecamera inquadra le strutture accoglienti del Centro Fondo Rein, comprensivo di noleggio, scuola di sci ed il poligono biathlon dove gli appassionati locali si cimentano nel tiro a segno a 50 metri.",
        "perche_tenerlo_it": "Mostra come l'unione di sci di fondo e biathlon sia parte integrante della cultura quotidiana della valle, offrendo un'infrastruttura completa a misura di cittadino e ospite.",
        "label_de": "Langlaufzentrum Rein und die Biathlonkultur",
        "label_en": "Rein Cross-Country Center and Biathlon Culture",
        "tag_de": "Alltägliches Biathlon",
        "tag_en": "Daily Biathlon",
        "highlight_descrizione_visiva_de": "Die Kamera zeigt die einladenden Einrichtungen des Langlaufzentrums Rein, einschließlich Skiverleih, Skischule und das Biathlonzentrum, wo lokale Enthusiasten sich im 50-Meter-Schießen versuchen.",
        "highlight_descrizione_visiva_en": "The camera captures the welcoming facilities of the Rein Cross-Country Center, including ski rental, ski school, and the biathlon range where local enthusiasts practice 50-meter target shooting.",
        "perche_tenerlo_de": "Es zeigt, wie die Verbindung von Langlauf und Biathlon ein integraler Bestandteil der täglichen Kultur des Tals ist und eine umfassende Infrastruktur für Einheimische und Gäste bietet.",
        "perche_tenerlo_en": "It shows how the combination of cross-country skiing and biathlon is an integral part of the valley's daily culture, offering a complete infrastructure tailored to locals and guests."
      },
      {
        "segment_id": "L06-02",
        "start_sec": 65,
        "end_sec": 95,
        "duration_sec": 30,
        "label": "Scivolata Fluida nella Conca di Rein",
        "tag": "Conca Valliva",
        "highlight_descrizione_visiva": "Il tracciato si snoda ampio e sinuoso lungo la conca soleggiata e aperta di Rein. Sciatori si muovono con disinvoltura alternando tecnica classica e skating, circondati da spettacolari vette imbiancate.",
        "perche_tenerlo": "Celebra la generosità dello spazio aperto a 1.600 metri, che garantisce ampiezza visiva e tracciati confortevoli per qualsiasi livello tecnico.",
        "confidenza_1_5": 5,
        "label_it": "Scivolata Fluida nella Conca di Rein",
        "tag_it": "Conca Valliva",
        "highlight_descrizione_visiva_it": "Il tracciato si snoda ampio e sinuoso lungo la conca soleggiata e aperta di Rein. Sciatori si muovono con disinvoltura alternando tecnica classica e skating, circondati da spettacolari vette imbiancate.",
        "perche_tenerlo_it": "Celebra la generosità dello spazio aperto a 1.600 metri, che garantisce ampiezza visiva e tracciati confortevoli per qualsiasi livello tecnico.",
        "label_de": "Sanftes Gleiten im Rein-Becken",
        "label_en": "Smooth Gliding in the Rein Basin",
        "tag_de": "Talbecken",
        "tag_en": "Valley Basin",
        "highlight_descrizione_visiva_de": "Die Loipe schlängelt sich weitläufig und geschwungen durch das sonnige und offene Rein-Becken. Skifahrer bewegen sich mühelos, wechseln zwischen klassischer Technik und Skating, umgeben von spektakulären verschneiten Gipfeln.",
        "highlight_descrizione_visiva_en": "The trail winds widely and sinuously along the sunny and open Rein basin. Skiers move with ease, alternating between classic and skating techniques, surrounded by spectacular snow-covered peaks.",
        "perche_tenerlo_de": "Es zelebriert die Großzügigkeit des offenen Raumes auf 1.600 Metern, der visuelle Weite und komfortable Loipen für jedes technische Niveau garantiert.",
        "perche_tenerlo_en": "It celebrates the generosity of the open space at 1,600 meters, which guarantees visual expansiveness and comfortable trails for any technical level."
      },
      {
        "segment_id": "L06-03",
        "start_sec": 110,
        "end_sec": 140,
        "duration_sec": 30,
        "label": "Montagna Autentica e Paesaggio di Valle",
        "tag": "Natura Autentica",
        "highlight_descrizione_visiva": "La pista passa a ridosso di antichi masi montani in legno e costeggia ruscelli d'alta quota, mantenendo un'atmosfera di rustica intimità e wilderness, libera da installazioni turistiche pesanti.",
        "perche_tenerlo": "Valorizza il carattere rurale e la purezza paesaggistica dell'Ahrntal, ponendola in elegante contrappunto con la maestosità olimpica della vicina Anterselva.",
        "confidenza_1_5": 5,
        "label_it": "Montagna Autentica e Paesaggio di Valle",
        "tag_it": "Natura Autentica",
        "highlight_descrizione_visiva_it": "La pista passa a ridosso di antichi masi montani in legno e costeggia ruscelli d'alta quota, mantenendo un'atmosfera di rustica intimità e wilderness, libera da installazioni turistiche pesanti.",
        "perche_tenerlo_it": "Valorizza il carattere rurale e la purezza paesaggistica dell'Ahrntal, ponendola in elegante contrappunto con la maestosità olimpica della vicina Anterselva.",
        "label_de": "Authentische Bergwelt und Tal-Landschaft",
        "label_en": "Authentic Mountain and Valley Landscape",
        "tag_de": "Authentische Natur",
        "tag_en": "Authentic Nature",
        "highlight_descrizione_visiva_de": "Die Loipe führt an alten hölzernen Bergbauernhöfen vorbei und entlang von Gebirgsbächen, wobei sie eine Atmosphäre rustikaler Intimität und Wildnis bewahrt, frei von aufdringlichen touristischen Installationen.",
        "highlight_descrizione_visiva_en": "The trail passes close to ancient wooden mountain farms and runs alongside high-altitude streams, maintaining an atmosphere of rustic intimacy and wilderness, free from heavy tourist installations.",
        "perche_tenerlo_de": "Es hebt den ländlichen Charakter und die landschaftliche Reinheit des Ahrntals hervor und setzt es elegant in Kontrast zur olympischen Majestät des nahen Antholztals.",
        "perche_tenerlo_en": "It highlights the rural character and scenic purity of the Ahrntal Valley, placing it in elegant counterpoint to the Olympic majesty of nearby Antholz."
      },
      {
        "segment_id": "L06-04",
        "start_sec": 185,
        "end_sec": 215,
        "duration_sec": 30,
        "label": "Consapevolezza e Sfida Climatica Locale",
        "tag": "Sfida Climatica",
        "highlight_descrizione_visiva": "Inquadratura laterale ravvicinata della pista in cui la neve naturale, sebbene diffusa sul piano sciabile, appare più rada ai margini con sprazzi di vegetazione d'alta quota che spuntano spontaneamente.",
        "perche_tenerlo": "Fornisce una testimonianza onesta e trasparente delle variazioni climatiche anche a 1.600 metri, sposando pienamente la filosofia informativa e di sensibilizzazione Interreg.",
        "confidenza_1_5": 5,
        "label_it": "Consapevolezza e Sfida Climatica Locale",
        "tag_it": "Sfida Climatica",
        "highlight_descrizione_visiva_it": "Inquadratura laterale ravvicinata della pista in cui la neve naturale, sebbene diffusa sul piano sciabile, appare più rada ai margini con sprazzi di vegetazione d'alta quota che spuntano spontaneamente.",
        "perche_tenerlo_it": "Fornisce una testimonianza onesta e trasparente delle variazioni climatiche anche a 1.600 metri, sposando pienamente la filosofia informativa e di sensibilizzazione Interreg.",
        "label_de": "Bewusstsein und lokale Klima-Herausforderung",
        "label_en": "Awareness and Local Climate Challenge",
        "tag_de": "Klima-Herausforderung",
        "tag_en": "Climate Challenge",
        "highlight_descrizione_visiva_de": "Nahaufnahme von der Loipe, auf der Naturschnee zwar auf der gesamten Skifläche verbreitet ist, an den Rändern jedoch spärlicher wirkt, mit vereinzelt hervorlugender hochalpiner Vegetation.",
        "highlight_descrizione_visiva_en": "Close-up side shot of the trail where natural snow, although spread across the skiable surface, appears sparser at the edges with spontaneous high-altitude vegetation peeking through.",
        "perche_tenerlo_de": "Es liefert ein ehrliches und transparentes Zeugnis der Klimaveränderungen auch auf 1.600 Metern und entspricht voll und ganz der Interreg-Informations- und Sensibilisierungsphilosophie.",
        "perche_tenerlo_en": "It provides an honest and transparent testimony of climate variations even at 1,600 meters, fully embracing the Interreg information and awareness philosophy."
      },
      {
        "segment_id": "L06-05",
        "start_sec": 260,
        "end_sec": 290,
        "duration_sec": 30,
        "label": "Skiworld Ahrntal – Rete Integrata Multi-Stagione",
        "tag": "Infrastruttura Multi-Stagione",
        "highlight_descrizione_visiva": "Vengono riprese le indicazioni per lo Skiworld Ahrntal e l'accesso coordinato ai servizi locali di trasporto pubblico, che collegano il fondo all'experience alpina di Speikboden e Klausberg.",
        "perche_tenerlo": "Illustra la visione di un comprensorio integrato che valorizza il territorio tutto l'anno e favorisce soluzioni di mobilità e ospitalità sostenibili e interconnesse.",
        "confidenza_1_5": 5,
        "label_it": "Skiworld Ahrntal – Rete Integrata Multi-Stagione",
        "tag_it": "Infrastruttura Multi-Stagione",
        "highlight_descrizione_visiva_it": "Vengono riprese le indicazioni per lo Skiworld Ahrntal e l'accesso coordinato ai servizi locali di trasporto pubblico, che collegano il fondo all'experience alpina di Speikboden e Klausberg.",
        "perche_tenerlo_it": "Illustra la visione di un comprensorio integrato che valorizza il territorio tutto l'anno e favorisce soluzioni di mobilità e ospitalità sostenibili e interconnesse.",
        "label_de": "Skiworld Ahrntal – Integriertes Mehrjahresnetzwerk",
        "label_en": "Skiworld Ahrntal – Integrated Multi-Season Network",
        "tag_de": "Mehrjahres-Infrastruktur",
        "tag_en": "Multi-Season Infrastructure",
        "highlight_descrizione_visiva_de": "Die Beschilderung für die Skiworld Ahrntal und der koordinierte Zugang zu den lokalen öffentlichen Verkehrsmitteln, die den Langlauf mit dem alpinen Erlebnis von Speikboden und Klausberg verbinden, werden gezeigt.",
        "highlight_descrizione_visiva_en": "The signage for the Skiworld Ahrntal and coordinated access to local public transport services, which connect cross-country skiing to the alpine experience of Speikboden and Klausberg, are filmed.",
        "perche_tenerlo_de": "Dies veranschaulicht die Vision einer integrierten Destination, die die Region das ganze Jahr über aufwertet und nachhaltige sowie vernetzte Mobilitäts- und Beherbergungslösungen fördert.",
        "perche_tenerlo_en": "It illustrates the vision of an integrated resort area that enhances the region year-round and promotes sustainable and interconnected mobility and hospitality solutions."
      },
      {
        "segment_id": "L06-06",
        "start_sec": 410,
        "end_sec": 440,
        "duration_sec": 30,
        "label": "Momento Immersivo sotto l'Hochgall",
        "tag": "Momento Immersivo",
        "highlight_descrizione_visiva": "Un maestoso piano sequenza mette in risalto l'immensa sagoma rocciosa dell'Hochgall che domina maestosa la conca innevata. Il silenzio assordante dell'alta montagna avvolge il tracciato in un'atmosfera magica.",
        "perche_tenerlo": "Costituisce il momento di maggior pregio visivo ed emotivo del video, trasmettendo al meglio la sensazione di pace e la forza ancestrale delle Alpi Aurine.",
        "confidenza_1_5": 5,
        "label_it": "Momento Immersivo sotto l'Hochgall",
        "tag_it": "Momento Immersivo",
        "highlight_descrizione_visiva_it": "Un maestoso piano sequenza mette in risalto l'immensa sagoma rocciosa dell'Hochgall che domina maestosa la conca innevata. Il silenzio assordante dell'alta montagna avvolge il tracciato in un'atmosfera magica.",
        "perche_tenerlo_it": "Costituisce il momento di maggior pregio visivo ed emotivo del video, trasmettendo al meglio la sensazione di pace e la forza ancestrale delle Alpi Aurine.",
        "label_de": "Immersiver Moment unter dem Hochgall",
        "label_en": "Immersive Moment beneath the Hochgall",
        "tag_de": "Immersiver Moment",
        "tag_en": "Immersive Moment",
        "highlight_descrizione_visiva_de": "Eine majestätische Plansequenz hebt die immense Felssilhouette des Hochgall hervor, die das verschneite Becken majestätisch dominiert. Die ohrenbetäubende Stille des Hochgebirges hüllt die Loipe in eine magische Atmosphäre.",
        "highlight_descrizione_visiva_en": "A majestic long take highlights the immense rocky silhouette of Hochgall, majestically dominating the snow-covered basin. The deafening silence of the high mountains envelops the trail in a magical atmosphere.",
        "perche_tenerlo_de": "Dies ist der visuell und emotional wertvollste Moment des Videos, der das Gefühl von Frieden und die ursprüngliche Kraft der Zillertaler Alpen am besten vermittelt.",
        "perche_tenerlo_en": "This constitutes the most visually and emotionally valuable moment of the video, best conveying the feeling of peace and the ancestral power of the Ahrntal Alps."
      }
    ],
    "name_it": "Ahrntal / Valle Aurina – Rein in Taufers / Riva di Tures",
    "name_de": "Ahrntal / Valle Aurina – Rein in Taufers / Riva di Tures",
    "name_en": "Ahrntal / Valle Aurina – Rein in Taufers / Riva di Tures",
    "description_it": "STRADA A — Analisi del tracciato d'alta quota a Rein in Taufers (1.600 m slm). Un percorso che illustra con onestà e trasparenza scientifica la sfida del riscaldamento globale in media montagna, valorizzando la ricchezza delle risposte strutturali e di sostenibilità della Valle Aurina.",
    "description_de": "STRADA A — Analyse der Höhenloipe in Rein in Taufers (1.600 m ü.d.M.). Eine Tour, die ehrlich und wissenschaftlich transparent die Herausforderung der globalen Erwärmung im Mittelgebirge aufzeigt und dabei die vielfältigen strukturellen und nachhaltigen Antworten des Ahrntals hervorhebt.",
    "description_en": "ROUTE A — Analysis of the high-altitude track in Rein in Taufers (1,600 m a.s.l.). A route that honestly and scientifically transparently illustrates the challenge of global warming in medium-altitude mountains, highlighting the rich structural and sustainability responses of the Ahrntal Valley.",
    "gpxUrls": [
      "https://www.dolomititenero.it/gpx/ahrntal-rein-in-taufers.gpx"
    ]
  },
  {
    "id": "ahrntal-kasern",
    "prefix": "L05",
    "name": "Ahrntal / Valle Aurina – Kasern-Casere",
    "subName": "Sonnenloipe → Fine Valle → Soglia delle Alpi",
    "videoId": "Wsw9SFHYpD0",
    "durationText": "07:56 (476s)",
    "videoTitle": "DolomitiNordicSki ValleAurina Ahrntal Rein in Taufers Rundloipe Rein in Taufers",
    "description": "STRADA B — Un viaggio nel punto più settentrionale d'Italia, a 1.600 m slm. Casere è la soglia dove finisce la strada e inizia la wilderness alpina: un tracciato ad altissima affidabilità nevosa naturale dominato dai ghiacciai del Pizzo Rosso, ricco di una storia millenaria di minatori, pellegrini e cura respiratoria nel cuore della montagna.",
    "pisteText": "Sonnenloipe (Pista del Sole di Casere)",
    "openingGuarantee": "Casere / Kasern: la loipe più alta e più garantita della Valle Aurina. Neve naturale abbondante da dicembre grazie all'alta quota e all'esposizione soleggiata della Sonnenloipe. Parco Naturale Vedrette di Ries-Aurina — territorio intatto e incontaminato. Il luogo dove la Valle Aurina mostra il suo volto più estremo e più autentico.",
    "scenicDetails": "Fine della strada carrabile italiana verso nord. Terzo centro abitato più a nord d'Italia, porta verso la Vetta d'Italia (2.912 m — punto più settentrionale della penisola). Dominata dal Pizzo Rosso e dal Picco dei Tre Signori con i ghiacciai delle Vedrette di Ries. Centro Visite del Parco Naturale, Cappella del 1455, Berghotel operativo da 500 anni. La DNS nella sua forma più estrema.",
    "workNotes": "STRADA B — unicità geografica assoluta. Casere è narrativamente la più ricca di tutte le 10 piste. 5 hotspot: geografia estrema, loipe garantita, parco naturale, storia sacra/mineraria, speleoterapia. Connessione narrativa interna alla Valle Aurina: Oberrasen (problema neve) → Rein (risposta locale) → Kasern (qui la quota risolve tutto naturalmente). Connessione con Anterselva: stesso Parco Vedrette di Ries, stessa area protetta che tocca il Passo Stalle. Connessione con Osttirol: entrambe porte verso gli Alti Tauri. Vetta d'Italia (2.912 m): il dato geografico più forte e verificabile — punto più settentrionale della penisola italiana, raggiungibile solo da Casere. Berghotel Kasern: 500+ anni di attività ininterrotta — il dato storico più forte in tutta la rete DNS.",
    "isPlaceholder": false,
    "hotspots": [
      {
        "id": "H05-01",
        "name": "Casere / Kasern – il confine del mondo italiano",
        "trigger_sec": 25,
        "panoee_url": "https://tour.panoee.net/69ef34fcba25609f794ff6ed",
        "infoText": "• Casere / Kasern: 1.600 m slm, 87 abitanti\n• Terzo centro abitato più a nord d'Italia\n• La strada carrabile finisce qui: oltre si va solo a piedi verso la Vetta d'Italia (2.912 m) — punto più settentrionale della penisola italiana\n• Prima attestazione storica: 1315-1325 come 'ze Chesern' (casera = malga di formaggio)\n• Il nome tedesco Knappenegg significa 'cresta dei minatori' — la storia mineraria è scritta anche nel toponimo\n• Connessione con gli Alti Tauri austriaci: la stessa area protetta che tocca anche il Passo Stalle di Anterselva",
        "name_it": "Casere / Kasern – il confine del mondo italiano",
        "infoText_it": "• Casere / Kasern: 1.600 m slm, 87 abitanti\n• Terzo centro abitato più a nord d'Italia\n• La strada carrabile finisce qui: oltre si va solo a piedi verso la Vetta d'Italia (2.912 m) — punto più settentrionale della penisola italiana\n• Prima attestazione storica: 1315-1325 come 'ze Chesern' (casera = malga di formaggio)\n• Il nome tedesco Knappenegg significa 'cresta dei minatori' — la storia mineraria è scritta anche nel toponimo\n• Connessione con gli Alti Tauri austriaci: la stessa area protetta che tocca anche il Passo Stalle di Anterselva",
        "name_de": "Casere / Kasern – il confine del mondo italiano",
        "name_en": "Casere / Kasern – il confine del mondo italiano",
        "infoText_de": "• Casere / Kasern: 1.600 m slm, 87 abitanti\n• Terzo centro abitato più a nord d'Italia\n• La strada carrabile finisce qui: oltre si va solo a piedi verso la Vetta d'Italia (2.912 m) — punto più settentrionale della penisola italiana\n• Prima attestazione storica: 1315-1325 come 'ze Chesern' (casera = malga di formaggio)\n• Il nome tedesco Knappenegg significa 'cresta dei minatori' — la storia mineraria è scritta anche nel toponimo\n• Connessione con gli Alti Tauri austriaci: la stessa area protetta che tocca anche il Passo Stalle di Anterselva",
        "infoText_en": "• Casere / Kasern: 1.600 m slm, 87 abitanti\n• Terzo centro abitato più a nord d'Italia\n• La strada carrabile finisce qui: oltre si va solo a piedi verso la Vetta d'Italia (2.912 m) — punto più settentrionale della penisola italiana\n• Prima attestazione storica: 1315-1325 come 'ze Chesern' (casera = malga di formaggio)\n• Il nome tedesco Knappenegg significa 'cresta dei minatori' — la storia mineraria è scritta anche nel toponimo\n• Connessione con gli Alti Tauri austriaci: la stessa area protetta che tocca anche il Passo Stalle di Anterselva"
      },
      {
        "id": "H05-02",
        "name": "Sonnenloipe – la pista del sole garantita",
        "trigger_sec": 165,
        "panoee_url": "https://tour.panoee.net/69ef34fcba25609f794ff6ed",
        "infoText": "• Sonnenloipe: 'pista del sole' — la più soleggiata e garantita della Valle Aurina\n• Alta quota + espionage favorevole = neve naturale affidabile da dicembre\n• Parte dal parcheggio terminale di Casere: la più estrema e autentica delle loipe DNS\n• Stile classico e skating su terreno aperto\n• Contrasto narrativo con Rein/Oberrasen: qui il clima funziona ancora — la quota è la risposta naturale al cambiamento climatico\n• Valle Aurina WS 2024/25: 9% neve artificiale, tra i dati migliori della rete DNS",
        "name_it": "Sonnenloipe – la pista del sole garantita",
        "infoText_it": "• Sonnenloipe: 'pista del sole' — la più soleggiata e garantita della Valle Aurina\n• Alta quota + espionage favorevole = neve naturale affidabile da dicembre\n• Parte dal parcheggio terminale di Casere: la più estrema e autentica delle loipe DNS\n• Stile classico e skating su terreno aperto\n• Contrasto narrativo con Rein/Oberrasen: qui il clima funziona ancora — la quota è la risposta naturale al cambiamento climatico\n• Valle Aurina WS 2024/25: 9% neve artificiale, tra i dati migliori della rete DNS",
        "name_de": "Sonnenloipe – la pista del sole garantita",
        "name_en": "Sonnenloipe – la pista del sole garantita",
        "infoText_de": "• Sonnenloipe: 'pista del sole' — la più soleggiata e garantita della Valle Aurina\n• Alta quota + espionage favorevole = neve naturale affidabile da dicembre\n• Parte dal parcheggio terminale di Casere: la più estrema e autentica delle loipe DNS\n• Stile classico e skating su terreno aperto\n• Contrasto narrativo con Rein/Oberrasen: qui il clima funziona ancora — la quota è la risposta naturale al cambiamento climatico\n• Valle Aurina WS 2024/25: 9% neve artificiale, tra i dati migliori della rete DNS",
        "infoText_en": "• Sonnenloipe: 'pista del sole' — la più soleggiata e garantita della Valle Aurina\n• Alta quota + espionage favorevole = neve naturale affidabile da dicembre\n• Parte dal parcheggio terminale di Casere: la più estrema e autentica delle loipe DNS\n• Stile classico e skating su terreno aperto\n• Contrasto narrativo con Rein/Oberrasen: qui il clima funziona ancora — la quota è la risposta naturale al cambiamento climatico\n• Valle Aurina WS 2024/25: 9% neve artificiale, tra i dati migliori della rete DNS"
      },
      {
        "id": "H05-03",
        "name": "Parco Naturale Vedrette di Ries-Aurina",
        "trigger_sec": 315,
        "panoee_url": "https://tour.panoee.net/69ef34fcba25609f794ff6ed",
        "infoText": "• Centro Visite del Parco Naturale situato proprio a Casere, dove finisce la strada\n• Plastico 3D del paesaggio, mostra sulla vita alpina, film 'Vivere a Predoi'\n• Il parco confina con il Parco Nazionale Alti Tauri (Austria): la più grande area protetta continua d'Europa\n• 80 cime oltre i 3.000 m nella stessa area\n• Ghiacciai del gruppo Vedrette di Ries visibili direttamente dalla loipe\n• Informazioni su agricoltura e artigianato dell'Alta Valle Aurina",
        "name_it": "Parco Naturale Vedrette di Ries-Aurina",
        "infoText_it": "• Centro Visite del Parco Naturale situato proprio a Casere, dove finisce la strada\n• Plastico 3D del paesaggio, mostra sulla vita alpina, film 'Vivere a Predoi'\n• Il parco confina con il Parco Nazionale Alti Tauri (Austria): la più grande area protetta continua d'Europa\n• 80 cime oltre i 3.000 m nella stessa area\n• Ghiacciai del gruppo Vedrette di Ries visibili direttamente dalla loipe\n• Informazioni su agricoltura e artigianato dell'Alta Valle Aurina",
        "name_de": "Parco Naturale Vedrette di Ries-Aurina",
        "name_en": "Parco Naturale Vedrette di Ries-Aurina",
        "infoText_de": "• Centro Visite del Parco Naturale situato proprio a Casere, dove finisce la strada\n• Plastico 3D del paesaggio, mostra sulla vita alpina, film 'Vivere a Predoi'\n• Il parco confina con il Parco Nazionale Alti Tauri (Austria): la più grande area protetta continua d'Europa\n• 80 cime oltre i 3.000 m nella stessa area\n• Ghiacciai del gruppo Vedrette di Ries visibili direttamente dalla loipe\n• Informazioni su agricoltura e artigianato dell'Alta Valle Aurina",
        "infoText_en": "• Centro Visite del Parco Naturale situato proprio a Casere, dove finisce la strada\n• Plastico 3D del paesaggio, mostra sulla vita alpina, film 'Vivere a Predoi'\n• Il parco confina con il Parco Nazionale Alti Tauri (Austria): la più grande area protetta continua d'Europa\n• 80 cime oltre i 3.000 m nella stessa area\n• Ghiacciai del gruppo Vedrette di Ries visibili direttamente dalla loipe\n• Informazioni su agricoltura e artigianato dell'Alta Valle Aurina"
      },
      {
        "id": "H05-04",
        "name": "Cappella di Santo Spirito – 1455",
        "trigger_sec": 320,
        "panoee_url": "https://tour.panoee.net/69ef34fcba25609f794ff6ed",
        "infoText": "• Heiliggeistkirche / Chiesa di Santo Spirito: costruita nel 1455 in stile tardogotico\n• Una delle chiese più antiche dell'Alto Adige\n• Era cappella dei minatori tirolesi e austriaci che attraversavano il Passo dei Tauri diretti a Salisburgo — rifugio spirituale prima delle ardue ascese alpine\n• Campanile a punta con tetto rosso: simbolo visivo di Casere, iconico nella neve\n• Il 'Schliefstein': la pietra del perdono dei peccati — tradizione popolare secolare\n• Il Berghotel Kasern accanto: operativo ininterrottamente da oltre 500 anni — prima ospizio per minatori e pellegrini, oggi hotel alpino",
        "name_it": "Cappella di Santo Spirito – 1455",
        "infoText_it": "• Heiliggeistkirche / Chiesa di Santo Spirito: costruita nel 1455 in stile tardogotico\n• Una delle chiese più antiche dell'Alto Adige\n• Era cappella dei minatori tirolesi e austriaci che attraversavano il Passo dei Tauri diretti a Salisburgo — rifugio spirituale prima delle ardue ascese alpine\n• Campanile a punta con tetto rosso: simbolo visivo di Casere, iconico nella neve\n• Il 'Schliefstein': la pietra del perdono dei peccati — tradizione popolare secolare\n• Il Berghotel Kasern accanto: operativo ininterrottamente da oltre 500 anni — prima ospizio per minatori e pellegrini, oggi hotel alpino",
        "name_de": "Cappella di Santo Spirito – 1455",
        "name_en": "Cappella di Santo Spirito – 1455",
        "infoText_de": "• Heiliggeistkirche / Chiesa di Santo Spirito: costruita nel 1455 in stile tardogotico\n• Una delle chiese più antiche dell'Alto Adige\n• Era cappella dei minatori tirolesi e austriaci che attraversavano il Passo dei Tauri diretti a Salisburgo — rifugio spirituale prima delle ardue ascese alpine\n• Campanile a punta con tetto rosso: simbolo visivo di Casere, iconico nella neve\n• Il 'Schliefstein': la pietra del perdono dei peccati — tradizione popolare secolare\n• Il Berghotel Kasern accanto: operativo ininterrottamente da oltre 500 anni — prima ospizio per minatori e pellegrini, oggi hotel alpino",
        "infoText_en": "• Heiliggeistkirche / Chiesa di Santo Spirito: costruita nel 1455 in stile tardogotico\n• Una delle chiese più antiche dell'Alto Adige\n• Era cappella dei minatori tirolesi e austriaci che attraversavano il Passo dei Tauri diretti a Salisburgo — rifugio spirituale prima delle ardue ascese alpine\n• Campanile a punta con tetto rosso: simbolo visivo di Casere, iconico nella neve\n• Il 'Schliefstein': la pietra del perdono dei peccati — tradizione popolare secolare\n• Il Berghotel Kasern accanto: operativo ininterrottamente da oltre 500 anni — prima ospizio per minatori e pellegrini, oggi hotel alpino"
      },
      {
        "id": "H05-05",
        "name": "Miniere di Predoi & Speleoterapia",
        "trigger_sec": 385,
        "panoee_url": "https://tour.panoee.net/69ef34fcba25609f794ff6ed",
        "infoText": "• Miniere di rame di Predoi: attive dalla preistoria, documentate dal Quattrocento\n• 7 gallerie orizzontali parallele scavate inseguendo il filone di rame fino a 2.000 m\n• Centro Climatico Predoi: unico in Italia — speleoterapia in galleria a 1,1 km dalla luce del giorno, temperatura costante 8-10°C\n• Indicato per asma, allergie, disturbi respiratori — riconosciuto in Austria, Germania, Slovenia, Repubblica Ceca\n• Motto: 'Io respiro' — aria purissima nel cuore della montagna\n• Museo delle Miniere a Cadipietra (Steinhaus): storia mineraria dall'estrazione al museo\n• La leggenda: un contadino che tornava con un toro scoprì il primo filone di rame quando l'animale scalciò nel terreno luccicante",
        "name_it": "Miniere di Predoi & Speleoterapia",
        "infoText_it": "• Miniere di rame di Predoi: attive dalla preistoria, documentate dal Quattrocento\n• 7 gallerie orizzontali parallele scavate inseguendo il filone di rame fino a 2.000 m\n• Centro Climatico Predoi: unico in Italia — speleoterapia in galleria a 1,1 km dalla luce del giorno, temperatura costante 8-10°C\n• Indicato per asma, allergie, disturbi respiratori — riconosciuto in Austria, Germania, Slovenia, Repubblica Ceca\n• Motto: 'Io respiro' — aria purissima nel cuore della montagna\n• Museo delle Miniere a Cadipietra (Steinhaus): storia mineraria dall'estrazione al museo\n• La leggenda: un contadino che tornava con un toro scoprì il primo filone di rame quando l'animale scalciò nel terreno luccicante",
        "name_de": "Miniere di Predoi & Speleoterapia",
        "name_en": "Miniere di Predoi & Speleoterapia",
        "infoText_de": "• Miniere di rame di Predoi: attive dalla preistoria, documentate dal Quattrocento\n• 7 gallerie orizzontali parallele scavate inseguendo il filone di rame fino a 2.000 m\n• Centro Climatico Predoi: unico in Italia — speleoterapia in galleria a 1,1 km dalla luce del giorno, temperatura costante 8-10°C\n• Indicato per asma, allergie, disturbi respiratori — riconosciuto in Austria, Germania, Slovenia, Repubblica Ceca\n• Motto: 'Io respiro' — aria purissima nel cuore della montagna\n• Museo delle Miniere a Cadipietra (Steinhaus): storia mineraria dall'estrazione al museo\n• La leggenda: un contadino che tornava con un toro scoprì il primo filone di rame quando l'animale scalciò nel terreno luccicante",
        "infoText_en": "• Miniere di rame di Predoi: attive dalla preistoria, documentate dal Quattrocento\n• 7 gallerie orizzontali parallele scavate inseguendo il filone di rame fino a 2.000 m\n• Centro Climatico Predoi: unico in Italia — speleoterapia in galleria a 1,1 km dalla luce del giorno, temperatura costante 8-10°C\n• Indicato per asma, allergie, disturbi respiratori — riconosciuto in Austria, Germania, Slovenia, Repubblica Ceca\n• Motto: 'Io respiro' — aria purissima nel cuore della montagna\n• Museo delle Miniere a Cadipietra (Steinhaus): storia mineraria dall'estrazione al museo\n• La leggenda: un contadino che tornava con un toro scoprì il primo filone di rame quando l'animale scalciò nel terreno luccicante"
      }
    ],
    "segments": [
      {
        "segment_id": "L05-01",
        "start_sec": 15,
        "end_sec": 45,
        "duration_sec": 30,
        "label": "Fine Valle e Soglia delle Vedrette di Ries",
        "tag": "Soglia Alpina",
        "highlight_descrizione_visiva": "La telecamera POV riprende il suggestivo parcheggio terminale di Casere, dove la strada carrabile finisce bruscamente lasciando spazio ad ampi manti nevosi vergini e ai primi cartelli del parco naturale.",
        "perche_tenerlo": "Stabilisce con grande efficacia fisica la collocazione geografica estrema di Casere come soglia d'accesso incontaminata e porta d'ingresso della wilderness alpina.",
        "confidenza_1_5": 5,
        "label_it": "Fine Valle e Soglia delle Vedrette di Ries",
        "tag_it": "Soglia Alpina",
        "highlight_descrizione_visiva_it": "La telecamera POV riprende il suggestivo parcheggio terminale di Casere, dove la strada carrabile finisce bruscamente lasciando spazio ad ampi manti nevosi vergini e ai primi cartelli del parco naturale.",
        "perche_tenerlo_it": "Stabilisce con grande efficacia fisica la collocazione geografica estrema di Casere come soglia d'accesso incontaminata e porta d'ingresso della wilderness alpina.",
        "label_de": "Talende und Schwelle der Rieserferner-Gruppe",
        "label_en": "Valley End and Rieserferner-Ahrn Threshold",
        "tag_de": "Geografie & Grenzen",
        "tag_en": "Geography & Borders",
        "highlight_descrizione_visiva_de": "Die POV-Kamera filmt den malerischen Endparkplatz in Kasern, wo die befahrbare Straße abrupt endet und weiten, unberührten Schneeflächen sowie den ersten Schildern des Naturparks Platz macht.",
        "highlight_descrizione_visiva_en": "The POV camera captures the picturesque terminal parking lot in Kasern, where the road abruptly ends, giving way to vast virgin snowfields and the first signs of the nature park.",
        "perche_tenerlo_de": "Stellt die extreme geografische Lage von Kasern als unberührte Zugangsschwelle und Tor zur alpinen Wildnis physisch sehr wirkungsvoll dar.",
        "perche_tenerlo_en": "Highly effectively establishes the extreme geographic location of Kasern as an pristine threshold and gateway to the alpine wilderness."
      },
      {
        "segment_id": "L05-02",
        "start_sec": 75,
        "end_sec": 105,
        "duration_sec": 30,
        "label": "Sonnenloipe – La Pista del Sole ad Alta Affidabilità",
        "tag": "Innevamento Naturale",
        "highlight_descrizione_visiva": "Inquadratura ariosa della Sonnenloipe, inondata dal sole d'alta quota, con sciatori che scivolano su una spessa e smagliante coltre di neve interamente naturale.",
        "perche_tenerlo": "Illustra l'eccezionale garanzia e affidabilità nevosa dovuta all'alta quota (1.600 m slm), posizionando Casere come rifugio climatico naturale perfetto.",
        "confidenza_1_5": 5,
        "label_it": "Sonnenloipe – La Pista del Sole ad Alta Affidabilità",
        "tag_it": "Innevamento Naturale",
        "highlight_descrizione_visiva_it": "Inquadratura ariosa della Sonnenloipe, inondata dal sole d'alta quota, con sciatori che scivolano su una spessa e smagliante coltre di neve interamente naturale.",
        "perche_tenerlo_it": "Illustra l'eccezionale garanzia e affidabilità nevosa dovuta all'alta quota (1.600 m slm), posizionando Casere come rifugio climatico naturale perfetto.",
        "label_de": "Sonnenloipe – Die schneesichere Piste der Sonne",
        "label_en": "Sonnenloipe – The High-Reliability Sun Trail",
        "tag_de": "Klima & Schneegarantie",
        "tag_en": "Climate & Snow Guarantee",
        "highlight_descrizione_visiva_de": "Weitläufige Aufnahme der Sonnenloipe, die im hochalpinen Sonnenlicht glänzt, während Langläufer sanft über eine dicke, makellose Naturschneedecke gleiten.",
        "highlight_descrizione_visiva_en": "An airy shot of the Sonnenloipe flooded with high-altitude sunlight, with skiers gliding over a thick, dazzling blanket of entirely natural snow.",
        "perche_tenerlo_de": "Veranschaulicht die hervorragende Schneegarantie und Zuverlässigkeit aufgrund der Höhenlage (1.600 m ü.d.M.) und positioniert Kasern als perfekten natürlichen Klimazufluchtsort.",
        "perche_tenerlo_en": "Illustrates the exceptional snow guarantee and reliability due to the high altitude (1,600 m a.s.l.), positioning Kasern as a perfect natural climate sanctuary."
      },
      {
        "segment_id": "L05-03",
        "start_sec": 155,
        "end_sec": 185,
        "duration_sec": 30,
        "label": "Sguardo sul Centro Visite del Parco Naturale",
        "tag": "Ambiente Protetto",
        "highlight_descrizione_visiva": "La ripresa lambisce il moderno e sobrio edificio in legno e vetro del Centro Visite del Parco Naturale Vedrette di Ries-Aurina, perfettamente inserito nell'ambiente innevato.",
        "perche_tenerlo": "Evidenzia il valore naturalistico di Casere, non semplice località turistica ma polo informativo e di sensibilizzazione ecologica del parco.",
        "confidenza_1_5": 5,
        "label_it": "Sguardo sul Centro Visite del Parco Naturale",
        "tag_it": "Ambiente Protetto",
        "highlight_descrizione_visiva_it": "La ripresa lambisce il moderno e sobrio edificio in legno e vetro del Centro Visite del Parco Naturale Vedrette di Ries-Aurina, perfettamente inserito nell'ambiente innevato.",
        "perche_tenerlo_it": "Evidenzia il valore naturalistico di Casere, non semplice località turistica ma polo informativo e di sensibilizzazione ecologica del parco.",
        "label_de": "Blick auf das Naturparkhaus",
        "label_en": "A Look at the Nature Park Visitor Centre",
        "tag_de": "Naturpark & Schutz",
        "tag_en": "Nature Park & Protection",
        "highlight_descrizione_visiva_de": "Die Kamera streift das moderne und schlichte Holz- und Glasgebäude des Naturparkhauses Rieserferner-Ahrn, das sich harmonisch in die verschneite Landschaft einfügt.",
        "highlight_descrizione_visiva_en": "The camera skims past the modern, understated wood and glass building of the Rieserferner-Ahrn Nature Park Visitor Centre, perfectly integrated into the snowy environment.",
        "perche_tenerlo_de": "Hebt den naturnahen Wert von Kasern hervor – nicht nur als reiner Touristenort, sondern als Informationszentrum und Pol für ökologische Sensibilisierung im Naturpark.",
        "perche_tenerlo_en": "Highlights the natural value of Kasern, not just as a simple tourist spot but as an information and ecological awareness hub of the park."
      },
      {
        "segment_id": "L05-04",
        "start_sec": 225,
        "end_sec": 255,
        "duration_sec": 30,
        "label": "Chiesetta di Santo Spirito immersa nella Neve",
        "tag": "Storia e Spiritualità",
        "highlight_descrizione_visiva": "Il volo radente della telecamera si avvicina all'incantevole Chiesetta gotica di Santo Spirito del 1455, con il suo inconfondibile campanile slanciato e tetto rosso che spicca nel bianco candido.",
        "perche_tenerlo": "Rappresenta il simbolo storico e spirituale più antico ed emozionante della valle, richiamando il passaggio dei minatori medievali verso il valico austriaco.",
        "confidenza_1_5": 5,
        "label_it": "Chiesetta di Santo Spirito immersa nella Neve",
        "tag_it": "Storia e Spiritualità",
        "highlight_descrizione_visiva_it": "Il volo radente della telecamera si avvicina all'incantevole Chiesetta gotica di Santo Spirito del 1455, con il suo inconfondibile campanile slanciato e tetto rosso che spicca nel bianco candido.",
        "perche_tenerlo_it": "Rappresenta il simbolo storico e spirituale più antico ed emozionante della valle, richiamando il passaggio dei minatori medievali verso il valico austriaco.",
        "label_de": "Heilig-Geist-Kirche im Schnee",
        "label_en": "Holy Spirit Chapel immersed in the Snow",
        "tag_de": "Kultur & Geschichte",
        "tag_en": "Culture & History",
        "highlight_descrizione_visiva_de": "Der tiefe Vorbeiflug der Kamera nähert sich der zauberhaften gotischen Heilig-Geist-Kirche von 1455 mit ihrem unverkennbaren, spitzen roten Kirchturm, der sich leuchtend vom strahlenden Weiß abhebt.",
        "highlight_descrizione_visiva_en": "The low-flying camera approaches the enchanting Gothic Holy Spirit Chapel from 1455, with its unmistakable slender spire and red roof standing out against the pure white.",
        "perche_tenerlo_de": "Repräsentiert das älteste und emotionalste historische und spirituelle Symbol des Tals und erinnert an den Weg der mittelalterlichen Bergleute über den Tauernpass nach Salzburg.",
        "perche_tenerlo_en": "Represents the oldest and most emotional historical and spiritual symbol of the valley, recalling the passage of medieval miners towards the Austrian pass."
      },
      {
        "segment_id": "L05-05",
        "start_sec": 305,
        "end_sec": 335,
        "duration_sec": 30,
        "label": "La Corona dei Ghiacciai del Pizzo Rosso",
        "tag": "Territorio Estremo",
        "highlight_descrizione_visiva": "La visuale si eleva maestosa verso i ghiacciai d'alta quota del Pizzo Rosso e del Picco dei Tre Signori, le cui cime svettano aspre e ghiacciate sullo sfondo blu cobalto.",
        "perche_tenerlo": "Mostra lo spettacolare e aspro ambiente d'alta montagna che circonda la pista di fondo, accentuando il carattere estremo e selvaggio di questa loipe d'alta quota.",
        "confidenza_1_5": 5,
        "label_it": "La Corona dei Ghiacciai del Pizzo Rosso",
        "tag_it": "Territorio Estremo",
        "highlight_descrizione_visiva_it": "La visuale si eleva maestosa verso i ghiacciai d'alta quota del Pizzo Rosso e del Picco dei Tre Signori, le cui cime svettano aspre e ghiacciate sullo sfondo blu cobalto.",
        "perche_tenerlo_it": "Mostra lo spettacolare e aspro ambiente d'alta montagna che circonda la pista di fondo, accentuando il carattere estremo e selvaggio di questa loipe d'alta quota.",
        "label_de": "Die Gletscherkrone des Rötspitzes",
        "label_en": "The Glacier Crown of Pizzo Rosso",
        "tag_de": "Gletscherlandschaft",
        "tag_en": "Glacier Landscape",
        "highlight_descrizione_visiva_de": "Der Blick erhebt sich majestätisch zu den hochalpinen Gletschern der Rötspitze und des Dreiherrnspitze, deren Gipfel schroff und eisig in den kobaltblauen Himmel ragen.",
        "highlight_descrizione_visiva_en": "The view rises majestically toward the high-altitude glaciers of Pizzo Rosso and Picco dei Tre Signori, whose peaks tower rugged and icy against the cobalt blue sky.",
        "perche_tenerlo_de": "Zeigt die spektakuläre und raue Hochgebirgswelt, die die Langlaufloipe umgibt, und betont den extremen und wilden Charakter dieser Höhenloipe.",
        "perche_tenerlo_en": "Shows the spectacular and rugged high-mountain environment surrounding the cross-country ski trail, emphasizing the extreme and wild character of this high-altitude loipe."
      },
      {
        "segment_id": "L05-06",
        "start_sec": 385,
        "end_sec": 415,
        "duration_sec": 30,
        "label": "Silenzio Assoluto all'Estremo Nord d'Italia",
        "tag": "Momento Immersivo",
        "highlight_descrizione_visiva": "Un'inquadratura ad ampio respiro della pista che scivola solitaria verso l'orizzonte candido delle montagne. Non si avvertono rumori, la luce dorata filtra tra le creste montane in un'atmosfera di pace ancestrale.",
        "perche_tenerlo": "Offre il momento lirico supremo del video, che cattura con grande purezza visiva il silenzio e la maestosa solitudine di questa soglia di confine alpino.",
        "confidenza_1_5": 5,
        "label_it": "Silenzio Assoluto all'Estremo Nord d'Italia",
        "tag_it": "Momento Immersivo",
        "highlight_descrizione_visiva_it": "Un'inquadratura ad ampio respiro della pista che scivola solitaria verso l'orizzonte candido delle montagne. Non si avvertono rumori, la luce dorata filtra tra le creste montane in un'atmosfera di pace ancestrale.",
        "perche_tenerlo_it": "Offre il momento lirico supremo del video, che cattura con grande purezza visiva il silenzio e la maestosa solitudine di questa soglia di confine alpino.",
        "label_de": "Absolute Stille am nördlichsten Punkt Italiens",
        "label_en": "Absolute Silence at Italy's Extreme North",
        "tag_de": "Poesie & Stille",
        "tag_en": "Poetry & Silence",
        "highlight_descrizione_visiva_de": "Eine weite Aufnahme der Loipe, die einsam dem weißen Horizont der Berge entgegenführt. Es sind keine Geräusche zu hören; das goldene Licht filtert durch die Bergkämme in einer Atmosphäre des Friedens.",
        "highlight_descrizione_visiva_en": "A wide-angle shot of the trail sliding lonely toward the snow-white mountain horizon. No sounds are heard, and the golden light filters through the mountain ridges in an atmosphere of ancestral peace.",
        "perche_tenerlo_de": "Bietet den ultimativen lyrischen Moment des Videos, der die Stille und die majestätische Einsamkeit dieses alpinen Grenzgebiets mit großer visueller Reinheit einfängt.",
        "perche_tenerlo_en": "Offers the supreme lyrical moment of the video, capturing with great visual purity the silence and majestic solitude of this alpine border threshold."
      }
    ],
    "name_it": "Ahrntal / Valle Aurina – Kasern-Casere",
    "name_de": "Ahrntal / Valle Aurina – Kasern-Casere",
    "name_en": "Ahrntal / Valle Aurina – Kasern-Casere",
    "description_it": "STRADA B — Un viaggio nel punto più settentrionale d'Italia, a 1.600 m slm. Casere è la soglia dove finisce la strada e inizia la wilderness alpina: un tracciato ad altissima affidabilità nevosa naturale dominato dai ghiacciai del Pizzo Rosso, ricco di una storia millenaria di minatori, pellegrini e cura respiratoria nel cuore della montagna.",
    "description_de": "STRADA B — Un viaggio nel punto più settentrionale d'Italia, a 1.600 m slm. Casere è la soglia dove finisce la strada e inizia la wilderness alpina: un tracciato ad altissima affidabilità nevosa naturale dominato dai ghiacciai del Pizzo Rosso, ricco di una storia millenaria di minatori, pellegrini e cura respiratoria nel cuore della montagna.",
    "description_en": "STRADA B — Un viaggio nel punto più settentrionale d'Italia, a 1.600 m slm. Casere è la soglia dove finisce la strada e inizia la wilderness alpina: un tracciato ad altissima affidabilità nevosa naturale dominato dai ghiacciai del Pizzo Rosso, ricco di una storia millenaria di minatori, pellegrini e cura respiratoria nel cuore della montagna.",
    "gpxUrls": [
      "https://www.dolomititenero.it/gpx/ahrntal-kasern-casere.gpx"
    ]
  },
  {
    "id": "seiser-gardena",
    "prefix": "L08",
    "name": "Seiser Alm / Val Gardena – Monte Pana / Collegamento",
    "subName": "Centro Fondo Monte Pana → Palusc → Alpe di Siusi",
    "videoId": "0Uu6kiFGC8E",
    "durationText": "09:09 (549s)",
    "videoTitle": "DolomitiNordicSki AlpeDiSiusi Seiser Alm Wolfsbühl",
    "description": "STRADA B — Un viaggio nel punto di contatto tra due leggendari territori del fondo: l'Alpe di Siusi, l'altopiano più grande d'Europa, e la Val Gardena / Gherdëina con la sua cultura ladina millenaria. Il Prato Palusc con vista monumentale sul Sassolungo rappresenta il cuore panoramico di questo tracciato, che penetra nei boschi colpiti dalla Tempesta Vaia del 2018 per raccontare la rigenerazione forestale e la straordinaria sapienza artistica della scultura lignea gardenese.",
    "pisteText": "Centro Fondo Monte Pana: Mont Dessot (2,5 km), Palusc (5,2 km), Vedl Verzon (3,3 km), La Buja (6,7 km), Val Scura (7,5 km) e il tecnico Collegamento per l'Alpe di Siusi (8 km)",
    "openingGuarantee": "Monte Pana aperto da dicembre, neve garantita a 1.600-1.800 m. 30 km per tutti i livelli. Collegamento diretto all'Alpe di Siusi (80 km). Seggiovia da Santa Cristina.",
    "scenicDetails": "Direttamente sotto il Sassolungo, Dolomiti UNESCO. Il Prato Palusc: balcone naturale sulle Dolomiti più iconiche. Cucitura tra Val Gardena ladina e Alpe di Siusi. Il bosco porta i segni di Vaia — e la risposta creativa della cultura gardenese. La Saslong e i Mondiali 1970 sullo stesso versante.",
    "workNotes": "STRADA B con accento climatico Vaia. L08-02 (Palusc) è il segmento più importante: frame preciso per hotspot 360°. Struttura a 2 livelli in tutti gli hotspot: livello_1 = testo breve visibile (3-4 punti) approfondimento = dettagli per chi vuole sapere di più. 6 hotspot: centro fondo, Palusc 360°, Vaia+collegamento, cultura ladina/Gherdëina, scultura lignea, Saslong 1970. Connessione narrativa: Monte Pana è la cerniera — il prossimo video (Wolfsbühl) è l'altopiano aperto.",
    "isPlaceholder": false,
    "hotspots": [
      {
        "id": "H08-01",
        "name": "Centro Fondo Monte Pana",
        "trigger_sec": 15,
        "panoee_url": "https://tour.panoee.net/69ef359aba2560bc6b4ff737",
        "infoText": "• 30+ km di piste per tutti i livelli\n• Dal blu panoramico alla nera tecnica\n• Noleggio, scuola sci, spogliatoi riscaldati\n• Raggiungibile con seggiovia da S. Cristina\n\n[APPROFONDIMENTO]\n• Piste dettagliate: 🔵 Mont Dessot (2,5 km), 🔵 Palusc (5,2 km), 🔴 Vedl Verzon (3,3 km), 🔴 La Buja (6,7 km), ⚫ Val Scura (7,5 km), ⚫ Collegamento Alpe di Siusi (8 km)\n• Servizi: PanaStua ticket, cucina tè, stufa a legna, 2 trampolini salto per sci club, collina bambini\n• Due notti a stagione: piste aperte gratis al tramonto\n• Area DNS 09 (Monte Pana + Alpe di Siusi)",
        "name_it": "Centro Fondo Monte Pana",
        "infoText_it": "• 30+ km di piste per tutti i livelli\n• Dal blu panoramico alla nera tecnica\n• Noleggio, scuola sci, spogliatoi riscaldati\n• Raggiungibile con seggiovia da S. Cristina\n\n[APPROFONDIMENTO]\n• Piste dettagliate: 🔵 Mont Dessot (2,5 km), 🔵 Palusc (5,2 km), 🔴 Vedl Verzon (3,3 km), 🔴 La Buja (6,7 km), ⚫ Val Scura (7,5 km), ⚫ Collegamento Alpe di Siusi (8 km)\n• Servizi: PanaStua ticket, cucina tè, stufa a legna, 2 trampolini salto per sci club, collina bambini\n• Due notti a stagione: piste aperte gratis al tramonto\n• Area DNS 09 (Monte Pana + Alpe di Siusi)",
        "name_de": "Centro Fondo Monte Pana",
        "name_en": "Centro Fondo Monte Pana",
        "infoText_de": "• 30+ km di piste per tutti i livelli\n• Dal blu panoramico alla nera tecnica\n• Noleggio, scuola sci, spogliatoi riscaldati\n• Raggiungibile con seggiovia da S. Cristina\n\n[APPROFONDIMENTO]\n• Piste dettagliate: 🔵 Mont Dessot (2,5 km), 🔵 Palusc (5,2 km), 🔴 Vedl Verzon (3,3 km), 🔴 La Buja (6,7 km), ⚫ Val Scura (7,5 km), ⚫ Collegamento Alpe di Siusi (8 km)\n• Servizi: PanaStua ticket, cucina tè, stufa a legna, 2 trampolini salto per sci club, collina bambini\n• Due notti a stagione: piste aperte gratis al tramonto\n• Area DNS 09 (Monte Pana + Alpe di Siusi)",
        "infoText_en": "• 30+ km di piste per tutti i livelli\n• Dal blu panoramico alla nera tecnica\n• Noleggio, scuola sci, spogliatoi riscaldati\n• Raggiungibile con seggiovia da S. Cristina\n\n[APPROFONDIMENTO]\n• Piste dettagliate: 🔵 Mont Dessot (2,5 km), 🔵 Palusc (5,2 km), 🔴 Vedl Verzon (3,3 km), 🔴 La Buja (6,7 km), ⚫ Val Scura (7,5 km), ⚫ Collegamento Alpe di Siusi (8 km)\n• Servizi: PanaStua ticket, cucina tè, stufa a legna, 2 trampolini salto per sci club, collina bambini\n• Due notti a stagione: piste aperte gratis al tramonto\n• Area DNS 09 (Monte Pana + Alpe di Siusi)"
      },
      {
        "id": "H08-02",
        "name": "Prato Palusc & Sassolungo – HOTSPOT 360°",
        "trigger_sec": 120,
        "panoee_url": "https://tour.panoee.net/69ef359aba2560bc6b4ff737",
        "infoText": "• Vista frontale sul Gruppo del Sassolungo (3.181 m)\n• Pista più panoramica: larga, ondulata, aperta\n• Dolomiti Patrimonio UNESCO dal 2009\n• Il balcone naturale della Val Gardena\n\n[APPROFONDIMENTO]\n• Palusc: 5,2 km, blu, 191 m dislivello, ideale per amatori\n• Vista su Sassolungo (3.181 m) e Sassopiatto (2.964 m)\n• La Saslong (Coppa del Mondo) scende sullo stesso versante a est — fondo e sci alpino d'élite condividono la stessa montagna",
        "name_it": "Prato Palusc & Sassolungo – HOTSPOT 360°",
        "infoText_it": "• Vista frontale sul Gruppo del Sassolungo (3.181 m)\n• Pista più panoramica: larga, ondulata, aperta\n• Dolomiti Patrimonio UNESCO dal 2009\n• Il balcone naturale della Val Gardena\n\n[APPROFONDIMENTO]\n• Palusc: 5,2 km, blu, 191 m dislivello, ideale per amatori\n• Vista su Sassolungo (3.181 m) e Sassopiatto (2.964 m)\n• La Saslong (Coppa del Mondo) scende sullo stesso versante a est — fondo e sci alpino d'élite condividono la stessa montagna",
        "name_de": "Prato Palusc & Sassolungo – HOTSPOT 360°",
        "name_en": "Prato Palusc & Sassolungo – HOTSPOT 360°",
        "infoText_de": "• Vista frontale sul Gruppo del Sassolungo (3.181 m)\n• Pista più panoramica: larga, ondulata, aperta\n• Dolomiti Patrimonio UNESCO dal 2009\n• Il balcone naturale della Val Gardena\n\n[APPROFONDIMENTO]\n• Palusc: 5,2 km, blu, 191 m dislivello, ideale per amatori\n• Vista su Sassolungo (3.181 m) e Sassopiatto (2.964 m)\n• La Saslong (Coppa del Mondo) scende sullo stesso versante a est — fondo e sci alpino d'élite condividono la stessa montagna",
        "infoText_en": "• Vista frontale sul Gruppo del Sassolungo (3.181 m)\n• Pista più panoramica: larga, ondulata, aperta\n• Dolomiti Patrimonio UNESCO dal 2009\n• Il balcone naturale della Val Gardena\n\n[APPROFONDIMENTO]\n• Palusc: 5,2 km, blu, 191 m dislivello, ideale per amatori\n• Vista su Sassolungo (3.181 m) e Sassopiatto (2.964 m)\n• La Saslong (Coppa del Mondo) scende sullo stesso versante a est — fondo e sci alpino d'élite condividono la stessa montagna"
      },
      {
        "id": "H08-03",
        "name": "Collegamento Alpe di Siusi & Tempesta Vaia",
        "trigger_sec": 210,
        "panoee_url": "https://tour.panoee.net/69ef359aba2560bc6b4ff737",
        "infoText": "• 8 km nera attraverso la Val Jender: solo esperti\n• Ottobre 2018: Tempesta Vaia ha abbattuto 14 milioni di alberi nelle Dolomiti\n• Il bosco che vedi si sta rigenerando\n• Risposta gardenese: il legno Vaia diventa scultura\n\n[APPROFONDIMENTO]\n• Pista tecnica e stretta: salite e discese sostenute, non adatta a principianti. In alternativa: bus\n• Vaia 2018: raffiche a 200 km/h, 42.500 ettari colpiti, danni per 3 miliardi di euro\n• In Alto Adige: 4.140 ettari colpiti, 95% del legname recuperato nelle aree accessibili\n• Causa strutturale: monocolture di abete rosso con radici superficiali — il bosco misto resiste meglio\n• Biodiversità forestale = resilienza climatica\n• Risposta gardenese: legno Vaia per filiera locale e arte (scultori trasformano gli alberi in sculture)",
        "name_it": "Collegamento Alpe di Siusi & Tempesta Vaia",
        "infoText_it": "• 8 km nera attraverso la Val Jender: solo esperti\n• Ottobre 2018: Tempesta Vaia ha abbattuto 14 milioni di alberi nelle Dolomiti\n• Il bosco che vedi si sta rigenerando\n• Risposta gardenese: il legno Vaia diventa scultura\n\n[APPROFONDIMENTO]\n• Pista tecnica e stretta: salite e discese sostenute, non adatta a principianti. In alternativa: bus\n• Vaia 2018: raffiche a 200 km/h, 42.500 ettari colpiti, danni per 3 miliardi di euro\n• In Alto Adige: 4.140 ettari colpiti, 95% del legname recuperato nelle aree accessibili\n• Causa strutturale: monocolture di abete rosso con radici superficiali — il bosco misto resiste meglio\n• Biodiversità forestale = resilienza climatica\n• Risposta gardenese: legno Vaia per filiera locale e arte (scultori trasformano gli alberi in sculture)",
        "name_de": "Collegamento Alpe di Siusi & Tempesta Vaia",
        "name_en": "Collegamento Alpe di Siusi & Tempesta Vaia",
        "infoText_de": "• 8 km nera attraverso la Val Jender: solo esperti\n• Ottobre 2018: Tempesta Vaia ha abbattuto 14 milioni di alberi nelle Dolomiti\n• Il bosco che vedi si sta rigenerando\n• Risposta gardenese: il legno Vaia diventa scultura\n\n[APPROFONDIMENTO]\n• Pista tecnica e stretta: salite e discese sostenute, non adatta a principianti. In alternativa: bus\n• Vaia 2018: raffiche a 200 km/h, 42.500 ettari colpiti, danni per 3 miliardi di euro\n• In Alto Adige: 4.140 ettari colpiti, 95% del legname recuperato nelle aree accessibili\n• Causa strutturale: monocolture di abete rosso con radici superficiali — il bosco misto resiste meglio\n• Biodiversità forestale = resilienza climatica\n• Risposta gardenese: legno Vaia per filiera locale e arte (scultori trasformano gli alberi in sculture)",
        "infoText_en": "• 8 km nera attraverso la Val Jender: solo esperti\n• Ottobre 2018: Tempesta Vaia ha abbattuto 14 milioni di alberi nelle Dolomiti\n• Il bosco che vedi si sta rigenerando\n• Risposta gardenese: il legno Vaia diventa scultura\n\n[APPROFONDIMENTO]\n• Pista tecnica e stretta: salite e discese sostenute, non adatta a principianti. In alternativa: bus\n• Vaia 2018: raffiche a 200 km/h, 42.500 ettari colpiti, danni per 3 miliardi di euro\n• In Alto Adige: 4.140 ettari colpiti, 95% del legname recuperato nelle aree accessibili\n• Causa strutturale: monocolture di abete rosso con radici superficiali — il bosco misto resiste meglio\n• Biodiversità forestale = resilienza climatica\n• Risposta gardenese: legno Vaia per filiera locale e arte (scultori trasformano gli alberi in sculture)"
      },
      {
        "id": "H08-04",
        "name": "Gherdëina – la lingua più antica delle Alpi",
        "trigger_sec": 310,
        "panoee_url": "https://tour.panoee.net/69ef359aba2560bc6b4ff737",
        "infoText": "• Il ladino è la lingua più antica delle Alpi\n• Parlato in Val Gardena da oltre 8 secoli\n• Tre lingue su ogni cartello: ladino, tedesco, italiano\n• Non è folklore: è vita quotidiana\n\n[APPROFONDIMENTO]\n• Il ladino nasce dalla fusione del latino volgare con parlate alpine preromane — attestato già nel X secolo (993 d.C.)\n• Terza lingua ufficiale in Alto Adige: obbligatoria nelle scuole, TV (RAI Ladina), radio, giornali, teatro\n• Val Gardena in ladino = Gherdëina; Santa Cristina = Sankte Cristin; Saslong = Saslonch\n• La Meridiana di Simon Moroder sul Monte Pana: opera d'arte pubblica contemporanea di un artista ladino",
        "name_it": "Gherdëina – la lingua più antica delle Alpi",
        "infoText_it": "• Il ladino è la lingua più antica delle Alpi\n• Parlato in Val Gardena da oltre 8 secoli\n• Tre lingue su ogni cartello: ladino, tedesco, italiano\n• Non è folklore: è vita quotidiana\n\n[APPROFONDIMENTO]\n• Il ladino nasce dalla fusione del latino volgare con parlate alpine preromane — attestato già nel X secolo (993 d.C.)\n• Terza lingua ufficiale in Alto Adige: obbligatoria nelle scuole, TV (RAI Ladina), radio, giornali, teatro\n• Val Gardena in ladino = Gherdëina; Santa Cristina = Sankte Cristin; Saslong = Saslonch\n• La Meridiana di Simon Moroder sul Monte Pana: opera d'arte pubblica contemporanea di un artista ladino",
        "name_de": "Gherdëina – la lingua più antica delle Alpi",
        "name_en": "Gherdëina – la lingua più antica delle Alpi",
        "infoText_de": "• Il ladino è la lingua più antica delle Alpi\n• Parlato in Val Gardena da oltre 8 secoli\n• Tre lingue su ogni cartello: ladino, tedesco, italiano\n• Non è folklore: è vita quotidiana\n\n[APPROFONDIMENTO]\n• Il ladino nasce dalla fusione del latino volgare con parlate alpine preromane — attestato già nel X secolo (993 d.C.)\n• Terza lingua ufficiale in Alto Adige: obbligatoria nelle scuole, TV (RAI Ladina), radio, giornali, teatro\n• Val Gardena in ladino = Gherdëina; Santa Cristina = Sankte Cristin; Saslong = Saslonch\n• La Meridiana di Simon Moroder sul Monte Pana: opera d'arte pubblica contemporanea di un artista ladino",
        "infoText_en": "• Il ladino è la lingua più antica delle Alpi\n• Parlato in Val Gardena da oltre 8 secoli\n• Tre lingue su ogni cartello: ladino, tedesco, italiano\n• Non è folklore: è vita quotidiana\n\n[APPROFONDIMENTO]\n• Il ladino nasce dalla fusione del latino volgare con parlate alpine preromane — attestato già nel X secolo (993 d.C.)\n• Terza lingua ufficiale in Alto Adige: obbligatoria nelle scuole, TV (RAI Ladina), radio, giornali, teatro\n• Val Gardena in ladino = Gherdëina; Santa Cristina = Sankte Cristin; Saslong = Saslonch\n• La Meridiana di Simon Moroder sul Monte Pana: opera d'arte pubblica contemporanea di un artista ladino"
      },
      {
        "id": "H08-05",
        "name": "Scultura lignea – 400 anni di arte dal cirmolo",
        "trigger_sec": 410,
        "panoee_url": "https://tour.panoee.net/69ef359aba2560bc6b4ff737",
        "infoText": "• Dal XVII secolo: il legno di cirmolo diventa arte\n• Sculture sacre esportate in tutto il mondo\n• Oggi: marchio di tutela, liceo artistico, UNIKA\n• Il legno Vaia 2018 = nuova materia prima\n\n[APPROFONDIMENTO]\n• Nata come attività invernale nei masi gardenesi per via della scarsa fertilità dei terreni\n• Già nel 1700 si contavano 50 scultori nella valle; famose in tutto il mondo le Dutch Dolls (bambole snodabili)\n• Marchio di tutela per sculture a mano introdotto nel 1969; Liceo artistico a Ortisei attivo dal 1872\n• Premio Saslong Trophy: busto del vincitore scolpito in legno 3D",
        "name_it": "Scultura lignea – 400 anni di arte dal cirmolo",
        "infoText_it": "• Dal XVII secolo: il legno di cirmolo diventa arte\n• Sculture sacre esportate in tutto il mondo\n• Oggi: marchio di tutela, liceo artistico, UNIKA\n• Il legno Vaia 2018 = nuova materia prima\n\n[APPROFONDIMENTO]\n• Nata come attività invernale nei masi gardenesi per via della scarsa fertilità dei terreni\n• Già nel 1700 si contavano 50 scultori nella valle; famose in tutto il mondo le Dutch Dolls (bambole snodabili)\n• Marchio di tutela per sculture a mano introdotto nel 1969; Liceo artistico a Ortisei attivo dal 1872\n• Premio Saslong Trophy: busto del vincitore scolpito in legno 3D",
        "name_de": "Scultura lignea – 400 anni di arte dal cirmolo",
        "name_en": "Scultura lignea – 400 anni di arte dal cirmolo",
        "infoText_de": "• Dal XVII secolo: il legno di cirmolo diventa arte\n• Sculture sacre esportate in tutto il mondo\n• Oggi: marchio di tutela, liceo artistico, UNIKA\n• Il legno Vaia 2018 = nuova materia prima\n\n[APPROFONDIMENTO]\n• Nata come attività invernale nei masi gardenesi per via della scarsa fertilità dei terreni\n• Già nel 1700 si contavano 50 scultori nella valle; famose in tutto il mondo le Dutch Dolls (bambole snodabili)\n• Marchio di tutela per sculture a mano introdotto nel 1969; Liceo artistico a Ortisei attivo dal 1872\n• Premio Saslong Trophy: busto del vincitore scolpito in legno 3D",
        "infoText_en": "• Dal XVII secolo: il legno di cirmolo diventa arte\n• Sculture sacre esportate in tutto il mondo\n• Oggi: marchio di tutela, liceo artistico, UNIKA\n• Il legno Vaia 2018 = nuova materia prima\n\n[APPROFONDIMENTO]\n• Nata come attività invernale nei masi gardenesi per via della scarsa fertilità dei terreni\n• Già nel 1700 si contavano 50 scultori nella valle; famose in tutto il mondo le Dutch Dolls (bambole snodabili)\n• Marchio di tutela per sculture a mano introdotto nel 1969; Liceo artistico a Ortisei attivo dal 1872\n• Premio Saslong Trophy: busto del vincitore scolpito in legno 3D"
      },
      {
        "id": "H08-06",
        "name": "Saslong & Mondiali 1970",
        "trigger_sec": 490,
        "panoee_url": "https://tour.panoee.net/69ef359aba2560bc6b4ff737",
        "infoText": "• Prima gara Coppa del Mondo: 14 febbraio 1969\n• Mondiali sci alpino 1970: la Val Gardena entra nell'orbita internazionale dello sport\n• Le Gobbe del Cammello: salto fino a 80 metri\n• Dal Monte Pana vedi la stessa montagna\n\n[APPROFONDIMENTO]\n• Saslong: costruita nel 1968, primo mondiale in Italia fuori da Cortina d'Ampezzo\n• Lunghezza 3.750 m, dislivello 830 m, partenza a 2.249 m slm\n• Effetto Mondiali: turismo raddoppiato, strutture rinnovate, Val Gardena diventa meta internazionale\n• Vincitori storici: Franz Klammer (4 vittorie), Kristian Ghedina (4), Aksel Lund Svindal (5), Aleksander Aamodt Kilde (5)",
        "name_it": "Saslong & Mondiali 1970",
        "infoText_it": "• Prima gara Coppa del Mondo: 14 febbraio 1969\n• Mondiali sci alpino 1970: la Val Gardena entra nell'orbita internazionale dello sport\n• Le Gobbe del Cammello: salto fino a 80 metri\n• Dal Monte Pana vedi la stessa montagna\n\n[APPROFONDIMENTO]\n• Saslong: costruita nel 1968, primo mondiale in Italia fuori da Cortina d'Ampezzo\n• Lunghezza 3.750 m, dislivello 830 m, partenza a 2.249 m slm\n• Effetto Mondiali: turismo raddoppiato, strutture rinnovate, Val Gardena diventa meta internazionale\n• Vincitori storici: Franz Klammer (4 vittorie), Kristian Ghedina (4), Aksel Lund Svindal (5), Aleksander Aamodt Kilde (5)",
        "name_de": "Saslong & Mondiali 1970",
        "name_en": "Saslong & Mondiali 1970",
        "infoText_de": "• Prima gara Coppa del Mondo: 14 febbraio 1969\n• Mondiali sci alpino 1970: la Val Gardena entra nell'orbita internazionale dello sport\n• Le Gobbe del Cammello: salto fino a 80 metri\n• Dal Monte Pana vedi la stessa montagna\n\n[APPROFONDIMENTO]\n• Saslong: costruita nel 1968, primo mondiale in Italia fuori da Cortina d'Ampezzo\n• Lunghezza 3.750 m, dislivello 830 m, partenza a 2.249 m slm\n• Effetto Mondiali: turismo raddoppiato, strutture rinnovate, Val Gardena diventa meta internazionale\n• Vincitori storici: Franz Klammer (4 vittorie), Kristian Ghedina (4), Aksel Lund Svindal (5), Aleksander Aamodt Kilde (5)",
        "infoText_en": "• Prima gara Coppa del Mondo: 14 febbraio 1969\n• Mondiali sci alpino 1970: la Val Gardena entra nell'orbita internazionale dello sport\n• Le Gobbe del Cammello: salto fino a 80 metri\n• Dal Monte Pana vedi la stessa montagna\n\n[APPROFONDIMENTO]\n• Saslong: costruita nel 1968, primo mondiale in Italia fuori da Cortina d'Ampezzo\n• Lunghezza 3.750 m, dislivello 830 m, partenza a 2.249 m slm\n• Effetto Mondiali: turismo raddoppiato, strutture rinnovate, Val Gardena diventa meta internazionale\n• Vincitori storici: Franz Klammer (4 vittorie), Kristian Ghedina (4), Aksel Lund Svindal (5), Aleksander Aamodt Kilde (5)"
      }
    ],
    "segments": [
      {
        "segment_id": "L08-01",
        "start_sec": 15,
        "end_sec": 45,
        "duration_sec": 30,
        "label": "Centro Fondo Monte Pana e Servizi",
        "tag": "Centro Fondo / Infrastruttura",
        "highlight_descrizione_visiva": "Inquadratura POV dello stadio di partenza, dove sono visibili le moderne strutture del centro fondo, l'ufficio ticket PanaStua, l'area noleggio e la collina dedicata all'apprendimento dei bambini.",
        "perche_tenerlo": "Mostra l'eccellenza infrastrutturale del centro d'ingresso e l'ampia gamma di servizi disponibili direttamente sulla pista.",
        "confidenza_1_5": 5,
        "label_it": "Centro Fondo Monte Pana e Servizi",
        "tag_it": "Centro Fondo / Infrastruttura",
        "highlight_descrizione_visiva_it": "Inquadratura POV dello stadio di partenza, dove sono visibili le moderne strutture del centro fondo, l'ufficio ticket PanaStua, l'area noleggio e la collina dedicata all'apprendimento dei bambini.",
        "perche_tenerlo_it": "Mostra l'eccellenza infrastrutturale del centro d'ingresso e l'ampia gamma di servizi disponibili direttamente sulla pista.",
        "label_de": "Langlaufzentrum Monte Pana und Dienstleistungen",
        "label_en": "Monte Pana Cross-Country Centre and Services",
        "tag_de": "Infrastruktur",
        "tag_en": "Infrastructure",
        "highlight_descrizione_visiva_de": "POV-Aufnahme des Startbereichs mit den modernen Einrichtungen des Langlaufzentrums, dem Ticketbüro PanaStua, dem Verleihbereich und dem Kinderland.",
        "highlight_descrizione_visiva_en": "POV shot of the starting area, showing the modern facilities of the cross-country centre, the PanaStua ticket office, the rental area, and the children's learning hill.",
        "perche_tenerlo_de": "Zeigt die hervorragende Infrastruktur des Einstiegszentrums und die breite Palette von Dienstleistungen, die direkt an der Loipe zur Verfügung stehen.",
        "perche_tenerlo_en": "Shows the infrastructural excellence of the entry hub and the wide range of services available directly on the trail."
      },
      {
        "segment_id": "L08-02",
        "start_sec": 110,
        "end_sec": 140,
        "duration_sec": 30,
        "label": "Prato Palusc e Vista sul Sassolungo",
        "tag": "Pista Palusc / Vista Sassolungo",
        "highlight_descrizione_visiva": "La pista si apre maestosamente sull'ampio Prato Palusc. L'inquadratura ravvicinata mette in mostra una pista larga e ondulata, dominata dall'imponente profilo innevato del Sassolungo.",
        "perche_tenerlo": "Cattura il momento visivamente più iconico e spettacolare dell'intero percorso, ideale come hotspot 360° per il virtual tour.",
        "confidenza_1_5": 5,
        "label_it": "Prato Palusc e Vista sul Sassolungo",
        "tag_it": "Pista Palusc / Vista Sassolungo",
        "highlight_descrizione_visiva_it": "La pista si apre maestosamente sull'ampio Prato Palusc. L'inquadratura ravvicinata mette in mostra una pista larga e ondulata, dominata dall'imponente profilo innevato del Sassolungo.",
        "perche_tenerlo_it": "Cattura il momento visivamente più iconico e spettacolare dell'intero percorso, ideale come hotspot 360° per il virtual tour.",
        "label_de": "Palusc-Wiese und Blick auf den Langkofel",
        "label_en": "Palusc Meadow and Sassolungo View",
        "tag_de": "Landschaftspanorama",
        "tag_en": "Scenic Panorama",
        "highlight_descrizione_visiva_de": "Die Loipe öffnet sich majestätisch auf der weiten Palusc-Wiese. Die Nahaufnahme zeigt eine breite, wellige Loipe, die vom imposanten, schneebedeckten Profil des Langkofels dominiert wird.",
        "highlight_descrizione_visiva_en": "The trail opens majestically onto the vast Palusc Meadow. The close-up shot highlights a wide, undulating trail dominated by the imposing snowy profile of the Sassolungo.",
        "perche_tenerlo_de": "Fängt den visuell ikonischsten und spektakulärsten Moment der gesamten Strecke ein – ideal als 360°-Hotspot für die virtuelle Tour.",
        "perche_tenerlo_en": "Captures the most visually iconic and spectacular moment of the entire route, ideal as a 360° hotspot for the virtual tour."
      },
      {
        "segment_id": "L08-03",
        "start_sec": 210,
        "end_sec": 240,
        "duration_sec": 30,
        "label": "Tratto nel Bosco e Segni di Tempesta Vaia",
        "tag": "Bosco Collegamento / Rigenerazione",
        "highlight_descrizione_visiva": "Percorso stretto e tecnico nel bosco di collegamento verso l'Alpe di Siusi, caratterizzato da radure con giovani alberi in crescita, che testimoniano la rigenerazione forestale post-Vaia.",
        "perche_tenerlo": "Evidenzia la biodiversità forestale e la resilienza del territorio di fronte agli eventi climatici estremi come la Tempesta Vaia del 2018.",
        "confidenza_1_5": 5,
        "label_it": "Tratto nel Bosco e Segni di Tempesta Vaia",
        "tag_it": "Bosco Collegamento / Rigenerazione",
        "highlight_descrizione_visiva_it": "Percorso stretto e tecnico nel bosco di collegamento verso l'Alpe di Siusi, caratterizzato da radure con giovani alberi in crescita, che testimoniano la rigenerazione forestale post-Vaia.",
        "perche_tenerlo_it": "Evidenzia la biodiversità forestale e la resilienza del territorio di fronte agli eventi climatici estremi come la Tempesta Vaia del 2018.",
        "label_de": "Waldabschnitt und Spuren des Vaia-Sturms",
        "label_en": "Forest Trail and Signs of Vaia Storm",
        "tag_de": "Resilienz & Natur",
        "tag_en": "Resilience & Nature",
        "highlight_descrizione_visiva_de": "Enger und technischer Loipenabschnitt im Verbindungswald zur Seiser Alm, geprägt von Lichtungen mit nachwachsenden Jungbäumen, die von der Waldregeneration nach dem Vaia-Sturm zeugen.",
        "highlight_descrizione_visiva_en": "Narrow and technical forest section connecting to the Alpe di Siusi, characterized by clearings with growing young trees, witnessing the post-Vaia forest regeneration.",
        "perche_tenerlo_de": "Hebt die forstliche Artenvielfalt und die Widerstandsfähigkeit des Territoriums gegenüber extremen Wetterereignissen wie dem Vaia-Sturm von 2018 hervor.",
        "perche_tenerlo_en": "Highlights forest biodiversity and the resilience of the territory in the face of extreme weather events such as the Vaia Storm of 2018."
      },
      {
        "segment_id": "L08-04",
        "start_sec": 310,
        "end_sec": 340,
        "duration_sec": 30,
        "label": "Masi Tradizionali e Architettura Gardenese",
        "tag": "Cultura Ladina / Paesaggio Abitato",
        "highlight_descrizione_visiva": "Passaggio suggestivo accanto a storici masi in legno e cappelle votive montane, incorniciati da cartelli trilingui che simboleggiano l'identità ladina della Val Gardena.",
        "perche_tenerlo": "Sottolinea l'identità culturale gardenese (Gherdëina) come comunità viva e integrata armonicamente con l'ambiente alpino.",
        "confidenza_1_5": 5,
        "label_it": "Masi Tradizionali e Architettura Gardenese",
        "tag_it": "Cultura Ladina / Paesaggio Abitato",
        "highlight_descrizione_visiva_it": "Passaggio suggestivo accanto a storici masi in legno e cappelle votive montane, incorniciati da cartelli trilingui che simboleggiano l'identità ladina della Val Gardena.",
        "perche_tenerlo_it": "Sottolinea l'identità culturale gardenese (Gherdëina) come comunità viva e integrata armonicamente con l'ambiente alpino.",
        "label_de": "Traditionelle Höfe und Grödner Architektur",
        "label_en": "Traditional Alpine Barns and Gardena Architecture",
        "tag_de": "Kulturidentität",
        "tag_en": "Cultural Identity",
        "highlight_descrizione_visiva_de": "Malerische Passage vorbei an historischen Holzhöfen und Votivkapellen, umrahmt von dreisprachigen Schildern, die die ladinische Identität von Gröden symbolisieren.",
        "highlight_descrizione_visiva_en": "Enchanting passage next to historic wooden alpine barns and votive chapels, framed by trilingual signs symbolizing the Ladin identity of Val Gardena.",
        "perche_tenerlo_de": "Unterstreicht die Grödner Kulturidentität (Gherdëina) als lebendige Gemeinschaft, die harmonisch in die alpine Umwelt integriert ist.",
        "perche_tenerlo_en": "Emphasizes the Gardenese cultural identity (Gherdëina) as a living community harmoniously integrated with the alpine environment."
      },
      {
        "segment_id": "L08-05",
        "start_sec": 410,
        "end_sec": 440,
        "duration_sec": 30,
        "label": "Il Versante del Ciampinoi e la Saslong",
        "tag": "Pista Saslong / Sci Alpino Mondiale",
        "highlight_descrizione_visiva": "La ripresa POV punta verso il versante del Ciampinoi a est, svelando le pendenze della mitica pista Saslong, teatro dei Mondiali 1970 e della Coppa del Mondo di sci alpino.",
        "perche_tenerlo": "Unisce la narrativa dello sci di fondo con l'epopea dello sci alpino d'élite sulla medesima montagna.",
        "confidenza_1_5": 5,
        "label_it": "Il Versante del Ciampinoi e la Saslong",
        "tag_it": "Pista Saslong / Sci Alpino Mondiale",
        "highlight_descrizione_visiva_it": "La ripresa POV punta verso il versante del Ciampinoi a est, svelando le pendenze della mitica pista Saslong, teatro dei Mondiali 1970 e della Coppa del Mondo di sci alpino.",
        "perche_tenerlo_it": "Unisce la narrativa dello sci di fondo con l'epopea dello sci alpino d'élite sulla medesima montagna.",
        "label_de": "Der Ciampinoi-Hang und die Saslong",
        "label_en": "The Ciampinoi Slope and Saslong Piste",
        "tag_de": "Ski-Legenden",
        "tag_en": "Ski Legends",
        "highlight_descrizione_visiva_de": "Die POV-Aufnahme richtet sich nach Osten auf den Ciampinoi-Hang und enthüllt die Steigungen der legendären Saslong-Piste, Austragungsort der Weltmeisterschaft 1970 und des alpinen Skiweltcups.",
        "highlight_descrizione_visiva_en": "The POV shot points towards the Ciampinoi slope to the east, revealing the steep gradients of the legendary Saslong track, host of the 1970 World Championships and Alpine Ski World Cup.",
        "perche_tenerlo_de": "Verbindet die Erzählung des Langlaufs mit dem Mythos des alpinen Skisports der Elite auf demselben Berg.",
        "perche_tenerlo_en": "Blends the narrative of cross-country skiing with the epic of elite alpine skiing on the very same mountain."
      },
      {
        "segment_id": "L08-06",
        "start_sec": 490,
        "end_sec": 520,
        "duration_sec": 30,
        "label": "Panorama Apice sulle Dolomiti UNESCO",
        "tag": "Momento Immersivo / Vastità e Silenzio",
        "highlight_descrizione_visiva": "Inquadratura panoramica d'alta quota che spazia sull'immensità dell'altopiano circondato dalle Dolomiti UNESCO, immerso nel silenzio solenne dell'inverno alpino.",
        "perche_tenerlo": "Rappresenta l'apice lirico ed estetico del video, trasmettendo una sensazione di pace profonda e comunione con la natura incontaminata.",
        "confidenza_1_5": 5,
        "label_it": "Panorama Apice sulle Dolomiti UNESCO",
        "tag_it": "Momento Immersivo / Vastità e Silenzio",
        "highlight_descrizione_visiva_it": "Inquadratura panoramica d'alta quota che spazia sull'immensità dell'altopiano circondato dalle Dolomiti UNESCO, immerso nel silenzio solenne dell'inverno alpino.",
        "perche_tenerlo_it": "Rappresenta l'apice lirico ed estetico del video, trasmettendo una sensazione di pace profonda e comunione con la natura incontaminata.",
        "label_de": "Gipfelpanorama über die UNESCO-Dolomiten",
        "label_en": "Peak Panorama over the UNESCO Dolomites",
        "tag_de": "Poesie & Aussicht",
        "tag_en": "Poetry & Views",
        "highlight_descrizione_visiva_de": "Panoramaschwenk in großer Höhe über die Unermesslichkeit des Hochplateaus, umgeben von den UNESCO-Dolomiten, eingehüllt in die feierliche Stille des alpinen Winters.",
        "highlight_descrizione_visiva_en": "Panoramic high-altitude shot sweeping over the vastness of the plateau surrounded by the UNESCO Dolomites, immersed in the solemn silence of the alpine winter.",
        "perche_tenerlo_de": "Stellt den lyrischen und ästhetischen Höhepunkt des Videos dar und vermittelt ein Gefühl von tiefem Frieden und Verbundenheit mit der unberührten Natur.",
        "perche_tenerlo_en": "Represents the lyrical and aesthetic pinnacle of the video, conveying a sense of deep peace and communion with pristine nature."
      }
    ],
    "name_it": "Seiser Alm / Val Gardena – Monte Pana / Collegamento",
    "name_de": "Seiser Alm / Val Gardena – Monte Pana / Collegamento",
    "name_en": "Seiser Alm / Val Gardena – Monte Pana / Collegamento",
    "description_it": "STRADA B — Un viaggio nel punto di contatto tra due leggendari territori del fondo: l'Alpe di Siusi, l'altopiano più grande d'Europa, e la Val Gardena / Gherdëina con la sua cultura ladina millenaria. Il Prato Palusc con vista monumentale sul Sassolungo rappresenta il cuore panoramico di questo tracciato, che penetra nei boschi colpiti dalla Tempesta Vaia del 2018 per raccontare la rigenerazione forestale e la straordinaria sapienza artistica della scultura lignea gardenese.",
    "description_de": "STRADA B — Un viaggio nel punto di contatto tra due leggendari territori del fondo: l'Alpe di Siusi, l'altopiano più grande d'Europa, e la Val Gardena / Gherdëina con la sua cultura ladina millenaria. Il Prato Palusc con vista monumentale sul Sassolungo rappresenta il cuore panoramico di questo tracciato, che penetra nei boschi colpiti dalla Tempesta Vaia del 2018 per raccontare la rigenerazione forestale e la straordinaria sapienza artistica della scultura lignea gardenese.",
    "description_en": "STRADA B — Un viaggio nel punto di contatto tra due leggendari territori del fondo: l'Alpe di Siusi, l'altopiano più grande d'Europa, e la Val Gardena / Gherdëina con la sua cultura ladina millenaria. Il Prato Palusc con vista monumentale sul Sassolungo rappresenta il cuore panoramico di questo tracciato, che penetra nei boschi colpiti dalla Tempesta Vaia del 2018 per raccontare la rigenerazione forestale e la straordinaria sapienza artistica della scultura lignea gardenese.",
    "gpxUrls": [
      "https://www.dolomititenero.it/gpx/seiser-alm-val-gardena.gpx"
    ]
  },
  {
    "id": "seiser-wolfsbuehl",
    "prefix": "L07",
    "name": "Seiser Alm / Alpe di Siusi – Wolfsbühl",
    "subName": "Ritsch → Wolfsbühl → Compatsch → 80 km sull'altopiano più grande d'Europa",
    "videoId": "GRWFyOpQ3-U",
    "durationText": "07:22 (442s)",
    "videoTitle": "DolomitiNordicSki Seiser Alm Wolfsbühl",
    "description": "L'Alpe di Siusi è il più grande altopiano d'Europa (56 km²), sospeso tra 1.700 e 2.200 m slm, con 80 km di loipe e 300 giorni di sole all'anno. Panorama 360° su tutte le Dolomiti iconiche.",
    "pisteText": "Ritsch - Wolfsbühl - Compatsch",
    "openingGuarantee": "Alpe di Siusi: loipe garantite da dicembre a inizio aprile. 100% aperto, 3% neve artificiale.",
    "scenicDetails": "L'altopiano più grande d'Europa: 56 km² sospesi tra le Dolomiti UNESCO. Panorama 360° su Sciliar, Sassolungo, Sassopiatto, Marmolada, Catinaccio. 80 km di loipe battute ogni sera. Pascolo dall'età del bronzo, oggi paradiso del fondo. La Moonlight Classic ogni anno illumina tutto questo con luna e mille fiaccole.",
    "workNotes": "STRADA B — paradiso assoluto. Ultima pista della serie DNS. 6 hotspot configurati secondo le specifiche tecniche.",
    "isPlaceholder": false,
    "hotspots": [
      {
        "id": "H07-01",
        "name": "Centro Fondo Ritsch – porta dell'altopiano",
        "trigger_sec": 15,
        "panoee_url": "https://tour.panoee.net/69ef359aba2560bc6b4ff737",
        "infoText": "• Punto di partenza principale: Hotel Ritsch\n• Biglietti al 'Loipencherrif' (tornello Ritsch)\n• 80 km di loipe a doppio/quadruplo tracciato\n• Accesso: bus da Saltria o pista da Monte Pana\n\n[APPROFONDIMENTO]\n• Il Ritsch è il punto di partenza autentico delle loipe dell'Alpe di Siusi — senza la massa della funivia di Compatsch.\n• Nordic Pass: disponibile in loco o incluso in molte offerte hotel.\n• 3 tipologie: Nordic Pass 3/7, Nordic Pass 7, Nordic Pass 14 — include bus navetta.\n• Accesso alternativo: collegamento bus Saltria-Ritsch o pista nera 8 km da Monte Pana (Val Gardena).\n• Da Spitzbühl a Hartl: l'intera superficie di 56 km² percorribile sugli sci da fondo.\n• Squadre nazionali sci fondo usano l'Alpe per allenamenti in quota (1.800-2.200 m): aria rarefatta ideale per resistenza aerobica.\n• WS 2024/25: 100% loipe aperte, 3% neve artificiale — miglior dato assoluto della rete DNS.",
        "name_it": "Centro Fondo Ritsch – porta dell'altopiano",
        "infoText_it": "• Punto di partenza principale: Hotel Ritsch\n• Biglietti al 'Loipencherrif' (tornello Ritsch)\n• 80 km di loipe a doppio/quadruplo tracciato\n• Accesso: bus da Saltria o pista da Monte Pana\n\n[APPROFONDIMENTO]\n• Il Ritsch è il punto di partenza autentico delle loipe dell'Alpe di Siusi — senza la massa della funivia di Compatsch.\n• Nordic Pass: disponibile in loco o incluso in molte offerte hotel.\n• 3 tipologie: Nordic Pass 3/7, Nordic Pass 7, Nordic Pass 14 — include bus navetta.\n• Accesso alternativo: collegamento bus Saltria-Ritsch o pista nera 8 km da Monte Pana (Val Gardena).\n• Da Spitzbühl a Hartl: l'intera superficie di 56 km² percorribile sugli sci da fondo.\n• Squadre nazionali sci fondo usano l'Alpe per allenamenti in quota (1.800-2.200 m): aria rarefatta ideale per resistenza aerobica.\n• WS 2024/25: 100% loipe aperte, 3% neve artificiale — miglior dato assoluto della rete DNS.",
        "name_de": "Centro Fondo Ritsch – porta dell'altopiano",
        "name_en": "Centro Fondo Ritsch – porta dell'altopiano",
        "infoText_de": "• Punto di partenza principale: Hotel Ritsch\n• Biglietti al 'Loipencherrif' (tornello Ritsch)\n• 80 km di loipe a doppio/quadruplo tracciato\n• Accesso: bus da Saltria o pista da Monte Pana\n\n[APPROFONDIMENTO]\n• Il Ritsch è il punto di partenza autentico delle loipe dell'Alpe di Siusi — senza la massa della funivia di Compatsch.\n• Nordic Pass: disponibile in loco o incluso in molte offerte hotel.\n• 3 tipologie: Nordic Pass 3/7, Nordic Pass 7, Nordic Pass 14 — include bus navetta.\n• Accesso alternativo: collegamento bus Saltria-Ritsch o pista nera 8 km da Monte Pana (Val Gardena).\n• Da Spitzbühl a Hartl: l'intera superficie di 56 km² percorribile sugli sci da fondo.\n• Squadre nazionali sci fondo usano l'Alpe per allenamenti in quota (1.800-2.200 m): aria rarefatta ideale per resistenza aerobica.\n• WS 2024/25: 100% loipe aperte, 3% neve artificiale — miglior dato assoluto della rete DNS.",
        "infoText_en": "• Punto di partenza principale: Hotel Ritsch\n• Biglietti al 'Loipencherrif' (tornello Ritsch)\n• 80 km di loipe a doppio/quadruplo tracciato\n• Accesso: bus da Saltria o pista da Monte Pana\n\n[APPROFONDIMENTO]\n• Il Ritsch è il punto di partenza autentico delle loipe dell'Alpe di Siusi — senza la massa della funivia di Compatsch.\n• Nordic Pass: disponibile in loco o incluso in molte offerte hotel.\n• 3 tipologie: Nordic Pass 3/7, Nordic Pass 7, Nordic Pass 14 — include bus navetta.\n• Accesso alternativo: collegamento bus Saltria-Ritsch o pista nera 8 km da Monte Pana (Val Gardena).\n• Da Spitzbühl a Hartl: l'intera superficie di 56 km² percorribile sugli sci da fondo.\n• Squadre nazionali sci fondo usano l'Alpe per allenamenti in quota (1.800-2.200 m): aria rarefatta ideale per resistenza aerobica.\n• WS 2024/25: 100% loipe aperte, 3% neve artificiale — miglior dato assoluto della rete DNS."
      },
      {
        "id": "H07-02",
        "name": "Vista 360° – la bussola delle Dolomiti",
        "trigger_sec": 165,
        "panoee_url": "https://tour.panoee.net/69ef359aba2560bc6b4ff737",
        "infoText": "• Vista simultanea su tutte le Dolomiti iconiche\n• Sciliar (2.450 m): simbolo dell'Alto Adige\n• Sassolungo (3.181 m) e Sassopiatto (2.995 m)\n• Marmolada (3.343 m): la regina delle Dolomiti\n\n[APPROFONDIMENTO]\n• Panorama 360° da nord in senso orario: Sass de Putia (2.873 m) — Odle/Puez (3.025 m) — Sella (3.152 m) — Sassolungo (3.181 m) — Sassopiatto (2.995 m) — Marmolada (3.343 m) — Pale di San Martino — Vajolet — Catinaccio (2.981 m) — Sciliar (2.450 m).\n• 300 giorni di sole all'anno: l'altopiano è soleggiato anche quando le valli sono nella nebbia.\n• L'Alpe di Siusi è quasi priva di strade carrabili: accesso auto vietato dalle 9 alle 17 tutto l'anno.\n• Foto 360°: il virtual tour apre qui, sulla bussola panoramica più completa delle Dolomiti.",
        "name_it": "Vista 360° – la bussola delle Dolomiti",
        "infoText_it": "• Vista simultanea su tutte le Dolomiti iconiche\n• Sciliar (2.450 m): simbolo dell'Alto Adige\n• Sassolungo (3.181 m) e Sassopiatto (2.995 m)\n• Marmolada (3.343 m): la regina delle Dolomiti\n\n[APPROFONDIMENTO]\n• Panorama 360° da nord in senso orario: Sass de Putia (2.873 m) — Odle/Puez (3.025 m) — Sella (3.152 m) — Sassolungo (3.181 m) — Sassopiatto (2.995 m) — Marmolada (3.343 m) — Pale di San Martino — Vajolet — Catinaccio (2.981 m) — Sciliar (2.450 m).\n• 300 giorni di sole all'anno: l'altopiano è soleggiato anche quando le valli sono nella nebbia.\n• L'Alpe di Siusi è quasi priva di strade carrabili: accesso auto vietato dalle 9 alle 17 tutto l'anno.\n• Foto 360°: il virtual tour apre qui, sulla bussola panoramica più completa delle Dolomiti.",
        "name_de": "Vista 360° – la bussola delle Dolomiti",
        "name_en": "Vista 360° – la bussola delle Dolomiti",
        "infoText_de": "• Vista simultanea su tutte le Dolomiti iconiche\n• Sciliar (2.450 m): simbolo dell'Alto Adige\n• Sassolungo (3.181 m) e Sassopiatto (2.995 m)\n• Marmolada (3.343 m): la regina delle Dolomiti\n\n[APPROFONDIMENTO]\n• Panorama 360° da nord in senso orario: Sass de Putia (2.873 m) — Odle/Puez (3.025 m) — Sella (3.152 m) — Sassolungo (3.181 m) — Sassopiatto (2.995 m) — Marmolada (3.343 m) — Pale di San Martino — Vajolet — Catinaccio (2.981 m) — Sciliar (2.450 m).\n• 300 giorni di sole all'anno: l'altopiano è soleggiato anche quando le valli sono nella nebbia.\n• L'Alpe di Siusi è quasi priva di strade carrabili: accesso auto vietato dalle 9 alle 17 tutto l'anno.\n• Foto 360°: il virtual tour apre qui, sulla bussola panoramica più completa delle Dolomiti.",
        "infoText_en": "• Vista simultanea su tutte le Dolomiti iconiche\n• Sciliar (2.450 m): simbolo dell'Alto Adige\n• Sassolungo (3.181 m) e Sassopiatto (2.995 m)\n• Marmolada (3.343 m): la regina delle Dolomiti\n\n[APPROFONDIMENTO]\n• Panorama 360° da nord in senso orario: Sass de Putia (2.873 m) — Odle/Puez (3.025 m) — Sella (3.152 m) — Sassolungo (3.181 m) — Sassopiatto (2.995 m) — Marmolada (3.343 m) — Pale di San Martino — Vajolet — Catinaccio (2.981 m) — Sciliar (2.450 m).\n• 300 giorni di sole all'anno: l'altopiano è soleggiato anche quando le valli sono nella nebbia.\n• L'Alpe di Siusi è quasi priva di strade carrabili: accesso auto vietato dalle 9 alle 17 tutto l'anno.\n• Foto 360°: il virtual tour apre qui, sulla bussola panoramica più completa delle Dolomiti."
      },
      {
        "id": "H07-03",
        "name": "L'altopiano più grande d'Europa – storia e geologia",
        "trigger_sec": 90,
        "panoee_url": "https://tour.panoee.net/69ef359aba2560bc6b4ff737",
        "infoText": "• 56 km² di altopiano: il più grande d'Europa\n• Pascolo dall'età del bronzo (3.000 anni fa)\n• Geologia: rocce del Triassico, 240 milioni di anni\n• Nel 1600 già descritta come unica al mondo\n\n[APPROFONDIMENTO]\n• Dall'età del bronzo: l'Alpe di Siusi era pascolo estivo e luogo di culto. Reperti votivi trovati sullo Sciliar testimoniano riti propiziatori.\n• Nel Medioevo: oltre mille persone vivevano sull'alpe d'estate per accudire il bestiame e produrre latte, formaggio e lardo.\n• 1600 — Marx Sittich von Wolkenstein: 'per il suo fascino ed estensione non trova simili nel resto del paese' — già allora unica.\n• Anni '30 del XX sec: primi impianti di risalita, primi alberghi — nasce il turismo invernale.\n• Geologia: strati del Triassico (240 milioni di anni fa) — antiche scogliere tropicali e bacini marini profondi emersi e diventati montagne.\n• Parco Naturale Sciliar-Catinaccio dal 1975: parte orientale dell'alpe protetta.\n• Dolomiti UNESCO dal 2009.\n• Ancora oggi: mucche, cavalli e pecore al pascolo d'estate — il rientro in autunno si celebra con una festa tradizionale.",
        "name_it": "L'altopiano più grande d'Europa – storia e geologia",
        "infoText_it": "• 56 km² di altopiano: il più grande d'Europa\n• Pascolo dall'età del bronzo (3.000 anni fa)\n• Geologia: rocce del Triassico, 240 milioni di anni\n• Nel 1600 già descritta come unica al mondo\n\n[APPROFONDIMENTO]\n• Dall'età del bronzo: l'Alpe di Siusi era pascolo estivo e luogo di culto. Reperti votivi trovati sullo Sciliar testimoniano riti propiziatori.\n• Nel Medioevo: oltre mille persone vivevano sull'alpe d'estate per accudire il bestiame e produrre latte, formaggio e lardo.\n• 1600 — Marx Sittich von Wolkenstein: 'per il suo fascino ed estensione non trova simili nel resto del paese' — già allora unica.\n• Anni '30 del XX sec: primi impianti di risalita, primi alberghi — nasce il turismo invernale.\n• Geologia: strati del Triassico (240 milioni di anni fa) — antiche scogliere tropicali e bacini marini profondi emersi e diventati montagne.\n• Parco Naturale Sciliar-Catinaccio dal 1975: parte orientale dell'alpe protetta.\n• Dolomiti UNESCO dal 2009.\n• Ancora oggi: mucche, cavalli e pecore al pascolo d'estate — il rientro in autunno si celebra con una festa tradizionale.",
        "name_de": "L'altopiano più grande d'Europa – storia e geologia",
        "name_en": "L'altopiano più grande d'Europa – storia e geologia",
        "infoText_de": "• 56 km² di altopiano: il più grande d'Europa\n• Pascolo dall'età del bronzo (3.000 anni fa)\n• Geologia: rocce del Triassico, 240 milioni di anni\n• Nel 1600 già descritta come unica al mondo\n\n[APPROFONDIMENTO]\n• Dall'età del bronzo: l'Alpe di Siusi era pascolo estivo e luogo di culto. Reperti votivi trovati sullo Sciliar testimoniano riti propiziatori.\n• Nel Medioevo: oltre mille persone vivevano sull'alpe d'estate per accudire il bestiame e produrre latte, formaggio e lardo.\n• 1600 — Marx Sittich von Wolkenstein: 'per il suo fascino ed estensione non trova simili nel resto del paese' — già allora unica.\n• Anni '30 del XX sec: primi impianti di risalita, primi alberghi — nasce il turismo invernale.\n• Geologia: strati del Triassico (240 milioni di anni fa) — antiche scogliere tropicali e bacini marini profondi emersi e diventati montagne.\n• Parco Naturale Sciliar-Catinaccio dal 1975: parte orientale dell'alpe protetta.\n• Dolomiti UNESCO dal 2009.\n• Ancora oggi: mucche, cavalli e pecore al pascolo d'estate — il rientro in autunno si celebra con una festa tradizionale.",
        "infoText_en": "• 56 km² di altopiano: il più grande d'Europa\n• Pascolo dall'età del bronzo (3.000 anni fa)\n• Geologia: rocce del Triassico, 240 milioni di anni\n• Nel 1600 già descritta come unica al mondo\n\n[APPROFONDIMENTO]\n• Dall'età del bronzo: l'Alpe di Siusi era pascolo estivo e luogo di culto. Reperti votivi trovati sullo Sciliar testimoniano riti propiziatori.\n• Nel Medioevo: oltre mille persone vivevano sull'alpe d'estate per accudire il bestiame e produrre latte, formaggio e lardo.\n• 1600 — Marx Sittich von Wolkenstein: 'per il suo fascino ed estensione non trova simili nel resto del paese' — già allora unica.\n• Anni '30 del XX sec: primi impianti di risalita, primi alberghi — nasce il turismo invernale.\n• Geologia: strati del Triassico (240 milioni di anni fa) — antiche scogliere tropicali e bacini marini profondi emersi e diventati montagne.\n• Parco Naturale Sciliar-Catinaccio dal 1975: parte orientale dell'alpe protetta.\n• Dolomiti UNESCO dal 2009.\n• Ancora oggi: mucche, cavalli e pecore al pascolo d'estate — il rientro in autunno si celebra con una festa tradizionale."
      },
      {
        "id": "H07-04",
        "name": "Sciliar & Leggende – le streghe del plenilunio",
        "trigger_sec": 245,
        "panoee_url": "https://tour.panoee.net/69ef359aba2560bc6b4ff737",
        "infoText": "• Lo Sciliar: simbolo dell'Alto Adige (2.450 m)\n• Da sempre luogo mistico e leggendario\n• Le streghe dello Sciliar: si riunivano al plenilunio sull'altopiano\n• Le 'Panche delle Streghe': formazioni rocciose sulla Bullaccia legate alle antiche leggende\n\n[APPROFONDIMENTO]\n• Lo Sciliar con la sua forma inconfondibile — pareti verticali e altopiano roccioso in cima — è stato considerato sacro fin dall'età del bronzo.\n• Reperti votivi in cima: ceramiche, utensili, resti di sacrifici animali — luogo di culto.\n• La leggenda delle streghe: durante il plenilunio si riunivano sull'altopiano per rituali, danze e pozioni magiche, con lo Sciliar come centro del loro potere.\n• Le Panche delle Streghe sulla Bullaccia: formazioni rocciose naturali dove si dice si tenessero i raduni.\n• Re Laurino e l'enrosadira: le rocce dolomitiche si tingono di rosa e arancione al tramonto — leggenda del re dei nani che trasformò il suo giardino di rose in roccia per dispetto.\n• Visibile dal Passo Nigra o dalle Panche delle Streghe: magia naturale spiegata dalla geologia, ma vissuta come fenomeno mistico.",
        "name_it": "Sciliar & Leggende – le streghe del plenilunio",
        "infoText_it": "• Lo Sciliar: simbolo dell'Alto Adige (2.450 m)\n• Da sempre luogo mistico e leggendario\n• Le streghe dello Sciliar: si riunivano al plenilunio sull'altopiano\n• Le 'Panche delle Streghe': formazioni rocciose sulla Bullaccia legate alle antiche leggende\n\n[APPROFONDIMENTO]\n• Lo Sciliar con la sua forma inconfondibile — pareti verticali e altopiano roccioso in cima — è stato considerato sacro fin dall'età del bronzo.\n• Reperti votivi in cima: ceramiche, utensili, resti di sacrifici animali — luogo di culto.\n• La leggenda delle streghe: durante il plenilunio si riunivano sull'altopiano per rituali, danze e pozioni magiche, con lo Sciliar come centro del loro potere.\n• Le Panche delle Streghe sulla Bullaccia: formazioni rocciose naturali dove si dice si tenessero i raduni.\n• Re Laurino e l'enrosadira: le rocce dolomitiche si tingono di rosa e arancione al tramonto — leggenda del re dei nani che trasformò il suo giardino di rose in roccia per dispetto.\n• Visibile dal Passo Nigra o dalle Panche delle Streghe: magia naturale spiegata dalla geologia, ma vissuta come fenomeno mistico.",
        "name_de": "Sciliar & Leggende – le streghe del plenilunio",
        "name_en": "Sciliar & Leggende – le streghe del plenilunio",
        "infoText_de": "• Lo Sciliar: simbolo dell'Alto Adige (2.450 m)\n• Da sempre luogo mistico e leggendario\n• Le streghe dello Sciliar: si riunivano al plenilunio sull'altopiano\n• Le 'Panche delle Streghe': formazioni rocciose sulla Bullaccia legate alle antiche leggende\n\n[APPROFONDIMENTO]\n• Lo Sciliar con la sua forma inconfondibile — pareti verticali e altopiano roccioso in cima — è stato considerato sacro fin dall'età del bronzo.\n• Reperti votivi in cima: ceramiche, utensili, resti di sacrifici animali — luogo di culto.\n• La leggenda delle streghe: durante il plenilunio si riunivano sull'altopiano per rituali, danze e pozioni magiche, con lo Sciliar come centro del loro potere.\n• Le Panche delle Streghe sulla Bullaccia: formazioni rocciose naturali dove si dice si tenessero i raduni.\n• Re Laurino e l'enrosadira: le rocce dolomitiche si tingono di rosa e arancione al tramonto — leggenda del re dei nani che trasformò il suo giardino di rose in roccia per dispetto.\n• Visibile dal Passo Nigra o dalle Panche delle Streghe: magia naturale spiegata dalla geologia, ma vissuta come fenomeno mistico.",
        "infoText_en": "• Lo Sciliar: simbolo dell'Alto Adige (2.450 m)\n• Da sempre luogo mistico e leggendario\n• Le streghe dello Sciliar: si riunivano al plenilunio sull'altopiano\n• Le 'Panche delle Streghe': formazioni rocciose sulla Bullaccia legate alle antiche leggende\n\n[APPROFONDIMENTO]\n• Lo Sciliar con la sua forma inconfondibile — pareti verticali e altopiano roccioso in cima — è stato considerato sacro fin dall'età del bronzo.\n• Reperti votivi in cima: ceramiche, utensili, resti di sacrifici animali — luogo di culto.\n• La leggenda delle streghe: durante il plenilunio si riunivano sull'altopiano per rituali, danze e pozioni magiche, con lo Sciliar come centro del loro potere.\n• Le Panche delle Streghe sulla Bullaccia: formazioni rocciose naturali dove si dice si tenessero i raduni.\n• Re Laurino e l'enrosadira: le rocce dolomitiche si tingono di rosa e arancione al tramonto — leggenda del re dei nani che trasformò il suo giardino di rose in roccia per dispetto.\n• Visibile dal Passo Nigra o dalle Panche delle Streghe: magia naturale spiegata dalla geologia, ma vissuta come fenomeno mistico."
      },
      {
        "id": "H07-05",
        "name": "Moonlight Classic – gara sotto la luna piena",
        "trigger_sec": 320,
        "panoee_url": "https://tour.panoee.net/69ef359aba2560bc6b4ff737",
        "infoText": "• Prima edizione: 2007 — ora alla 19ª edizione\n• Si corre nella prima notte di luna piena dell'anno\n• Partenza ore 20 da Compatsch — solo tecnica classica\n• 15 km o 30 km illuminati da luna e 1.000 fiaccole\n\n[APPROFONDIMENTO]\n• La Moonlight Classic è la gara di sci di fondo notturna più suggestiva delle Alpi.\n• Percorso 30 km: Compatsch → Wolfsbühl → Ritsch → Punta d'Oro → Palude Grande → Compatsch.\n• Percorso 15 km: variante ridotta sullo stesso tracciato.\n• Solo tecnica classica diagonale — nessuno skating.\n• Atmosfera: luna piena + 1.000 fiaccole lungo il percorso + silenzio dell'altopiano notturno.\n• Dal 2026: ingresso nel circuito Ski Classics Challenger — livello internazionale riconosciuto.\n• Partecipanti storici: Justyna Kowalczyk (doppia olimpionica polacca), Petter Northug, Tord Gjerdalen.\n• Premio in denaro fino a 14.000 euro per i vincitori.\n• Programma: dalle ore 16 specialità altoatesine, ore 19 corni alpini, ore 20 partenza di massa.\n• Solidarietà: 2 euro per iscrizione (raddoppiati dallo sponsor) vanno alla Sporthilfe Alto Adige.",
        "name_it": "Moonlight Classic – gara sotto la luna piena",
        "infoText_it": "• Prima edizione: 2007 — ora alla 19ª edizione\n• Si corre nella prima notte di luna piena dell'anno\n• Partenza ore 20 da Compatsch — solo tecnica classica\n• 15 km o 30 km illuminati da luna e 1.000 fiaccole\n\n[APPROFONDIMENTO]\n• La Moonlight Classic è la gara di sci di fondo notturna più suggestiva delle Alpi.\n• Percorso 30 km: Compatsch → Wolfsbühl → Ritsch → Punta d'Oro → Palude Grande → Compatsch.\n• Percorso 15 km: variante ridotta sullo stesso tracciato.\n• Solo tecnica classica diagonale — nessuno skating.\n• Atmosfera: luna piena + 1.000 fiaccole lungo il percorso + silenzio dell'altopiano notturno.\n• Dal 2026: ingresso nel circuito Ski Classics Challenger — livello internazionale riconosciuto.\n• Partecipanti storici: Justyna Kowalczyk (doppia olimpionica polacca), Petter Northug, Tord Gjerdalen.\n• Premio in denaro fino a 14.000 euro per i vincitori.\n• Programma: dalle ore 16 specialità altoatesine, ore 19 corni alpini, ore 20 partenza di massa.\n• Solidarietà: 2 euro per iscrizione (raddoppiati dallo sponsor) vanno alla Sporthilfe Alto Adige.",
        "name_de": "Moonlight Classic – gara sotto la luna piena",
        "name_en": "Moonlight Classic – gara sotto la luna piena",
        "infoText_de": "• Prima edizione: 2007 — ora alla 19ª edizione\n• Si corre nella prima notte di luna piena dell'anno\n• Partenza ore 20 da Compatsch — solo tecnica classica\n• 15 km o 30 km illuminati da luna e 1.000 fiaccole\n\n[APPROFONDIMENTO]\n• La Moonlight Classic è la gara di sci di fondo notturna più suggestiva delle Alpi.\n• Percorso 30 km: Compatsch → Wolfsbühl → Ritsch → Punta d'Oro → Palude Grande → Compatsch.\n• Percorso 15 km: variante ridotta sullo stesso tracciato.\n• Solo tecnica classica diagonale — nessuno skating.\n• Atmosfera: luna piena + 1.000 fiaccole lungo il percorso + silenzio dell'altopiano notturno.\n• Dal 2026: ingresso nel circuito Ski Classics Challenger — livello internazionale riconosciuto.\n• Partecipanti storici: Justyna Kowalczyk (doppia olimpionica polacca), Petter Northug, Tord Gjerdalen.\n• Premio in denaro fino a 14.000 euro per i vincitori.\n• Programma: dalle ore 16 specialità altoatesine, ore 19 corni alpini, ore 20 partenza di massa.\n• Solidarietà: 2 euro per iscrizione (raddoppiati dallo sponsor) vanno alla Sporthilfe Alto Adige.",
        "infoText_en": "• Prima edizione: 2007 — ora alla 19ª edizione\n• Si corre nella prima notte di luna piena dell'anno\n• Partenza ore 20 da Compatsch — solo tecnica classica\n• 15 km o 30 km illuminati da luna e 1.000 fiaccole\n\n[APPROFONDIMENTO]\n• La Moonlight Classic è la gara di sci di fondo notturna più suggestiva delle Alpi.\n• Percorso 30 km: Compatsch → Wolfsbühl → Ritsch → Punta d'Oro → Palude Grande → Compatsch.\n• Percorso 15 km: variante ridotta sullo stesso tracciato.\n• Solo tecnica classica diagonale — nessuno skating.\n• Atmosfera: luna piena + 1.000 fiaccole lungo il percorso + silenzio dell'altopiano notturno.\n• Dal 2026: ingresso nel circuito Ski Classics Challenger — livello internazionale riconosciuto.\n• Partecipanti storici: Justyna Kowalczyk (doppia olimpionica polacca), Petter Northug, Tord Gjerdalen.\n• Premio in denaro fino a 14.000 euro per i vincitori.\n• Programma: dalle ore 16 specialità altoatesine, ore 19 corni alpini, ore 20 partenza di massa.\n• Solidarietà: 2 euro per iscrizione (raddoppiati dallo sponsor) vanno alla Sporthilfe Alto Adige."
      },
      {
        "id": "H07-06",
        "name": "Squadre nazionali & allenamento in quota",
        "trigger_sec": 385,
        "panoee_url": "https://tour.panoee.net/69ef359aba2560bc6b4ff737",
        "infoText": "• 1.800-2.200 m slm: quota ideale per resistenza\n• Squadre nazionali di sci fondo si allenano qui\n• Aria rarefatta = adattamento cardiovascolare\n• Piste battute ogni sera a standard agonistico\n\n[APPROFONDIMENTO]\n• L'Alpe di Siusi è il principale altopiano di allenamento in quota per il fondo nordico nel Nord-Est italiano.\n• La quota tra 1.800 e 2.200 m produce adattamenti fisiologici significativi: aumento globuli rossi, miglioramento capacità aerobica, recupero più efficiente — stessi benefici delle camere ipobariche ma in un contesto naturale unico.\n• Piste a doppio o quadruplo tracciato: preparate ogni sera per garantire standard competitivi.\n• Tecnica classica e skating disponibili su tutti gli anelli principali.\n• WS 2024/25: 100% apertura con 3% neve artificiale — il dato tecnico più virtuoso di tutta la rete DNS, seconda solo a Cortina nel confronto con le altre destinazioni alpine europee.",
        "name_it": "Squadre nazionali & allenamento in quota",
        "infoText_it": "• 1.800-2.200 m slm: quota ideale per resistenza\n• Squadre nazionali di sci fondo si allenano qui\n• Aria rarefatta = adattamento cardiovascolare\n• Piste battute ogni sera a standard agonistico\n\n[APPROFONDIMENTO]\n• L'Alpe di Siusi è il principale altopiano di allenamento in quota per il fondo nordico nel Nord-Est italiano.\n• La quota tra 1.800 e 2.200 m produce adattamenti fisiologici significativi: aumento globuli rossi, miglioramento capacità aerobica, recupero più efficiente — stessi benefici delle camere ipobariche ma in un contesto naturale unico.\n• Piste a doppio o quadruplo tracciato: preparate ogni sera per garantire standard competitivi.\n• Tecnica classica e skating disponibili su tutti gli anelli principali.\n• WS 2024/25: 100% apertura con 3% neve artificiale — il dato tecnico più virtuoso di tutta la rete DNS, seconda solo a Cortina nel confronto con le altre destinazioni alpine europee.",
        "name_de": "Squadre nazionali & allenamento in quota",
        "name_en": "Squadre nazionali & allenamento in quota",
        "infoText_de": "• 1.800-2.200 m slm: quota ideale per resistenza\n• Squadre nazionali di sci fondo si allenano qui\n• Aria rarefatta = adattamento cardiovascolare\n• Piste battute ogni sera a standard agonistico\n\n[APPROFONDIMENTO]\n• L'Alpe di Siusi è il principale altopiano di allenamento in quota per il fondo nordico nel Nord-Est italiano.\n• La quota tra 1.800 e 2.200 m produce adattamenti fisiologici significativi: aumento globuli rossi, miglioramento capacità aerobica, recupero più efficiente — stessi benefici delle camere ipobariche ma in un contesto naturale unico.\n• Piste a doppio o quadruplo tracciato: preparate ogni sera per garantire standard competitivi.\n• Tecnica classica e skating disponibili su tutti gli anelli principali.\n• WS 2024/25: 100% apertura con 3% neve artificiale — il dato tecnico più virtuoso di tutta la rete DNS, seconda solo a Cortina nel confronto con le altre destinazioni alpine europee.",
        "infoText_en": "• 1.800-2.200 m slm: quota ideale per resistenza\n• Squadre nazionali di sci fondo si allenano qui\n• Aria rarefatta = adattamento cardiovascolare\n• Piste battute ogni sera a standard agonistico\n\n[APPROFONDIMENTO]\n• L'Alpe di Siusi è il principale altopiano di allenamento in quota per il fondo nordico nel Nord-Est italiano.\n• La quota tra 1.800 e 2.200 m produce adattamenti fisiologici significativi: aumento globuli rossi, miglioramento capacità aerobica, recupero più efficiente — stessi benefici delle camere ipobariche ma in un contesto naturale unico.\n• Piste a doppio o quadruplo tracciato: preparate ogni sera per garantire standard competitivi.\n• Tecnica classica e skating disponibili su tutti gli anelli principali.\n• WS 2024/25: 100% apertura con 3% neve artificiale — il dato tecnico più virtuoso di tutta la rete DNS, seconda solo a Cortina nel confronto con le altre destinazioni alpine europee."
      }
    ],
    "segments": [
      {
        "segment_id": "L07-01",
        "start_sec": 15,
        "end_sec": 45,
        "duration_sec": 30,
        "label": "Centro Fondo Ritsch e Punto di Partenza",
        "tag": "Centro Fondo / Ritsch",
        "highlight_descrizione_visiva": "Ripresa del suggestivo stadio di partenza al Ritsch, con l'Hotel Ritsch, il tornello di accesso 'Loipencherrif' per il controllo dei biglietti e l'inizio degli anelli battuti nel silenzio alpino.",
        "perche_tenerlo": "Presenta il punto nevralgico d'ingresso e l'autentica atmosfera del centro fondo d'alta quota dell'Alpe.",
        "confidenza_1_5": 5,
        "label_it": "Centro Fondo Ritsch e Punto di Partenza",
        "tag_it": "Centro Fondo / Ritsch",
        "highlight_descrizione_visiva_it": "Ripresa del suggestivo stadio di partenza al Ritsch, con l'Hotel Ritsch, il tornello di accesso 'Loipencherrif' per il controllo dei biglietti e l'inizio degli anelli battuti nel silenzio alpino.",
        "perche_tenerlo_it": "Presenta il punto nevralgico d'ingresso e l'autentica atmosfera del centro fondo d'alta quota dell'Alpe.",
        "label_de": "Langlaufzentrum Ritsch und Startpunkt",
        "label_en": "Ritsch Cross-Country Centre and Starting Point",
        "tag_de": "Zentrum & Einstieg",
        "tag_en": "Hub & Access",
        "highlight_descrizione_visiva_de": "Aufnahme des charmanten Startbereichs in Ritsch mit dem Hotel Ritsch, dem 'Loipencherrif'-Drehkreuz zur Ticketkontrolle und dem Beginn der gespurten Loipen in alpiner Stille.",
        "highlight_descrizione_visiva_en": "Shot of the charming starting stadium at Ritsch, featuring the Hotel Ritsch, the 'Loipencherrif' access turnstile for ticket check, and the start of the groomed loops in alpine silence.",
        "perche_tenerlo_de": "Präsentiert den zentralen Einstiegspunkt und die authentische Atmosphäre des hochgelegenen Langlaufzentrums der Alm.",
        "perche_tenerlo_en": "Presents the central entry point and the authentic atmosphere of the Alpe's high-altitude cross-country center."
      },
      {
        "segment_id": "L07-02",
        "start_sec": 90,
        "end_sec": 120,
        "duration_sec": 30,
        "label": "Vastità delle Loipe sull'Altopiano",
        "tag": "Loipe / Vastità",
        "highlight_descrizione_visiva": "Un passaggio dinamico su ampie piste a doppio e quadruplo tracciato che si snodano sinuose sull'altopiano innevato, offrendo un senso di libertà infinito e nessun confine visivo.",
        "perche_tenerlo": "Celebra l'estensione eccezionale dei 56 km² dell'Alpe di Siusi e il disegno sinuoso delle sue piste da sogno.",
        "confidenza_1_5": 5,
        "label_it": "Vastità delle Loipe sull'Altopiano",
        "tag_it": "Loipe / Vastità",
        "highlight_descrizione_visiva_it": "Un passaggio dinamico su ampie piste a doppio e quadruplo tracciato che si snodano sinuose sull'altopiano innevato, offrendo un senso di libertà infinito e nessun confine visivo.",
        "perche_tenerlo_it": "Celebra l'estensione eccezionale dei 56 km² dell'Alpe di Siusi e il disegno sinuoso delle sue piste da sogno.",
        "label_de": "Weite der Loipen auf dem Hochplateau",
        "label_en": "Vastness of Trails on the High Plateau",
        "tag_de": "Weite & Freiheit",
        "tag_en": "Vastness & Freedom",
        "highlight_descrizione_visiva_de": "Ein dynamischer Abschnitt auf breiten zwei- und viergespurten Loipen, die sich über das verschneite Hochplateau schlängeln und ein Gefühl unendlicher Freiheit ohne visuelle Grenzen vermitteln.",
        "highlight_descrizione_visiva_en": "A dynamic passage on wide double and quadruple tracks winding sinuously over the snowy plateau, offering an infinite sense of freedom with no visual boundaries.",
        "perche_tenerlo_de": "Feiert die außergewöhnliche Ausdehnung der 56 km² der Seiser Alm und das geschwungene Design ihrer Traumloipen.",
        "perche_tenerlo_en": "Celebrates the exceptional 56 km² extension of the Alpe di Siusi and the winding design of its dream trails."
      },
      {
        "segment_id": "L07-03",
        "start_sec": 165,
        "end_sec": 195,
        "duration_sec": 30,
        "label": "La Bussola Panoramica a 360° delle Dolomiti",
        "tag": "Bussola Panoramica",
        "highlight_descrizione_visiva": "Il culmine visivo del tracciato, dove lo sguardo spazia contemporaneamente dallo Sciliar al Sassolungo, dal Sassopiatto fino alla Marmolada e al Catinaccio, stagliati contro un cielo limpido.",
        "perche_tenerlo": "Identifica l'hotspot panoramico 360° principale, una straordinaria bussola geologica inserita nel patrimonio UNESCO.",
        "confidenza_1_5": 5,
        "label_it": "La Bussola Panoramica a 360° delle Dolomiti",
        "tag_it": "Bussola Panoramica",
        "highlight_descrizione_visiva_it": "Il culmine visivo del tracciato, dove lo sguardo spazia contemporaneamente dallo Sciliar al Sassolungo, dal Sassopiatto fino alla Marmolada e al Catinaccio, stagliati contro un cielo limpido.",
        "perche_tenerlo_it": "Identifica l'hotspot panoramico 360° principale, una straordinaria bussola geologica inserita nel patrimonio UNESCO.",
        "label_de": "Der panoramische 360°-Dolomitenkompass",
        "label_en": "The 360° Panoramic Dolomites Compass",
        "tag_de": "Aussichtshighlight",
        "tag_en": "Panoramic Highlight",
        "highlight_descrizione_visiva_de": "Der visuelle Höhepunkt der Strecke, bei dem der Blick gleichzeitig von der Sella über den Lang- und Plattkofel bis hin zur Marmolata und dem Rosengarten schweift, die sich vom klaren Himmel abheben.",
        "highlight_descrizione_visiva_en": "The visual climax of the track, where the gaze sweeps simultaneously from Sciliar to Sassolungo, Sassopiatto, up to Marmolada and Catinaccio, standing out against a clear sky.",
        "perche_tenerlo_de": "Identifiziert den wichtigsten 360°-Panoramahotspot, eine außergewöhnliche geologische Kompassnadel inmitten des UNESCO-Welterbes.",
        "perche_tenerlo_en": "Identifies the main 360° panoramic hotspot, an extraordinary geological compass set in the UNESCO Heritage site."
      },
      {
        "segment_id": "L07-04",
        "start_sec": 245,
        "end_sec": 275,
        "duration_sec": 30,
        "label": "Malghe Storiche e Paesaggio Culturale",
        "tag": "Paesaggio / Malghe",
        "highlight_descrizione_visiva": "Scorrimento fluido accanto a storici fienili in legno e tipiche baite alpine cariche di neve, simboli dell'economia agricola tradizionale che vive in armonia con lo sci nordico.",
        "perche_tenerlo": "Documenta la ricchezza culturale dell'alpeggio, tutelato nel Parco Naturale Sciliar-Catinaccio.",
        "confidenza_1_5": 5,
        "label_it": "Malghe Storiche e Paesaggio Culturale",
        "tag_it": "Paesaggio / Malghe",
        "highlight_descrizione_visiva_it": "Scorrimento fluido accanto a storici fienili in legno e tipiche baite alpine cariche di neve, simboli dell'economia agricola tradizionale che vive in armonia con lo sci nordico.",
        "perche_tenerlo_it": "Documenta la ricchezza culturale dell'alpeggio, tutelato nel Parco Naturale Sciliar-Catinaccio.",
        "label_de": "Historische Hütten und Kulturlandschaft",
        "label_en": "Historic Barns and Cultural Landscape",
        "tag_de": "Almgeschichte",
        "tag_en": "Alpine Heritage",
        "highlight_descrizione_visiva_de": "Fließendes Gleiten vorbei an historischen Holzstadeln und typischen schneebedeckten Almhütten, Symbole der traditionellen Landwirtschaft, die in Harmonie mit dem Langlaufsport koexistiert.",
        "highlight_descrizione_visiva_en": "Smooth gliding past historic wooden hay barns and typical snow-laden alpine huts, symbols of the traditional agricultural economy living in harmony with Nordic skiing.",
        "perche_tenerlo_de": "Dokumentiert den kulturellen Reichtum der Almwirtschaft, geschützt im Naturpark Schlern-Rosengarten.",
        "perche_tenerlo_en": "Documents the cultural richness of the alpine pastures, protected within the Sciliar-Catinaccio Nature Park."
      },
      {
        "segment_id": "L07-05",
        "start_sec": 320,
        "end_sec": 350,
        "duration_sec": 30,
        "label": "Il Tracciato della Moonlight Classic",
        "tag": "Moonlight Classic",
        "highlight_descrizione_visiva": "Passaggio lungo il percorso pianeggiante e sinuoso che collega Compatsch, Wolfsbühl e Ritsch, lo stesso tracciato che ogni anno ospita la suggestiva maratona notturna sotto la luna piena.",
        "perche_tenerlo": "Collega lo sport amatoriale con l'evento agonistico notturno più magico e rinomato dell'altopiano.",
        "confidenza_1_5": 5,
        "label_it": "Il Tracciato della Moonlight Classic",
        "tag_it": "Moonlight Classic",
        "highlight_descrizione_visiva_it": "Passaggio lungo il percorso pianeggiante e sinuoso che collega Compatsch, Wolfsbühl e Ritsch, lo stesso tracciato che ogni anno ospita la suggestiva maratona notturna sotto la luna piena.",
        "perche_tenerlo_it": "Collega lo sport amatoriale con l'evento agonistico notturno più magico e rinomato dell'altopiano.",
        "label_de": "Die Strecke des Moonlight Classic",
        "label_en": "The Moonlight Classic Race Track",
        "tag_de": "Tradition & Events",
        "tag_en": "Tradition & Events",
        "highlight_descrizione_visiva_de": "Fahrt entlang der flachen und geschwungenen Strecke, die Compatsch, Wolfsbühl und Ritsch verbindet – dieselbe Loipe, auf der alljährlich der stimmungsvolle Moonlight Classic Nachtmarathon unter dem Vollmond stattfindet.",
        "highlight_descrizione_visiva_en": "Passage along the flat and winding trail connecting Compatsch, Wolfsbühl, and Ritsch, the very same track that hosts the enchanting Moonlight Classic night marathon under the full moon each year.",
        "perche_tenerlo_de": "Verbindet Freizeitsport mit dem magischsten und bekanntesten nächtlichen Wettkampf auf dem Hochplateau.",
        "perche_tenerlo_en": "Connects amateur sport with the most magical and renowned night race of the high plateau."
      },
      {
        "segment_id": "L07-06",
        "start_sec": 385,
        "end_sec": 415,
        "duration_sec": 30,
        "label": "Momento Immersivo nel Silenzio Assoluto",
        "tag": "Momento Immersivo",
        "highlight_descrizione_visiva": "Una scivolata silenziosa e contemplativa nella luce dorata del tardo pomeriggio. Il fruscio degli sci sulla neve naturale e le ombre allungate delle vette dolomitiche creano un'atmosfera di pace assoluta.",
        "perche_tenerlo": "Rappresenta la chiusura poetica dell'intera serie DNS, celebrando il silenzio e la perfezione tecnica del paradiso del fondo.",
        "confidenza_1_5": 5,
        "label_it": "Momento Immersivo nel Silenzio Assoluto",
        "tag_it": "Momento Immersivo",
        "highlight_descrizione_visiva_it": "Una scivolata silenziosa e contemplativa nella luce dorata del tardo pomeriggio. Il fruscio degli sci sulla neve naturale e le ombre allungate delle vette dolomitiche creano un'atmosfera di pace assoluta.",
        "perche_tenerlo_it": "Rappresenta la chiusura poetica dell'intera serie DNS, celebrando il silenzio e la perfezione tecnica del paradiso del fondo.",
        "label_de": "Eintauchen in die absolute Stille",
        "label_en": "Immersive Moment in Absolute Silence",
        "tag_de": "Poesie & Finale",
        "tag_en": "Poetry & Finale",
        "highlight_descrizione_visiva_de": "Ein stilles und beschauliches Gleiten im goldenen Spätnachmittagslicht. Das Rascheln der Skier auf dem Naturschnee und die langen Schatten der Dolomitengipfel erzeugen eine Atmosphäre des absoluten Friedens.",
        "highlight_descrizione_visiva_en": "A silent and contemplative glide in the golden late-afternoon light. The rustling of skis on natural snow and the long shadows of the Dolomite peaks create an atmosphere of absolute peace.",
        "perche_tenerlo_de": "Stellt den poetischen Abschluss der gesamten DNS-Serie dar und feiert die Stille und technische Perfektion des Langlaufparadieses.",
        "perche_tenerlo_en": "Represents the poetic closure of the entire DNS series, celebrating the silence and technical perfection of the cross-country paradise."
      }
    ],
    "name_it": "Seiser Alm / Alpe di Siusi – Wolfsbühl",
    "name_de": "Seiser Alm / Alpe di Siusi – Wolfsbühl",
    "name_en": "Seiser Alm / Alpe di Siusi – Wolfsbühl",
    "description_it": "L'Alpe di Siusi è il più grande altopiano d'Europa (56 km²), sospeso tra 1.700 e 2.200 m slm, con 80 km di loipe e 300 giorni di sole all'anno. Panorama 360° su tutte le Dolomiti iconiche.",
    "description_de": "L'Alpe di Siusi è il più grande altopiano d'Europa (56 km²), sospeso tra 1.700 e 2.200 m slm, con 80 km di loipe e 300 giorni di sole all'anno. Panorama 360° su tutte le Dolomiti iconiche.",
    "description_en": "L'Alpe di Siusi è il più grande altopiano d'Europa (56 km²), sospeso tra 1.700 e 2.200 m slm, con 80 km di loipe e 300 giorni di sole all'anno. Panorama 360° su tutte le Dolomiti iconiche.",
    "gpxUrls": [
      "https://www.dolomititenero.it/gpx/seiser-alm-wolfsbuehl.gpx"
    ]
  }
];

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

// DolomitiLogo high-contrast vector wordmark and cross-country ski path matching the official PDF branding
export function DolomitiLogo({ className = "h-6" }: { className?: string }) {
  return (
    <img 
      src="/dolomiti-nordicski-logo-negativ-2025.png" 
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

export default function App() {
  const [tracks, setTracks] = useState<Track[]>(() => initializeLocalizedTracks(initialTracksData));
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
  const [lastUpdated, setLastUpdated] = useState<string>("2026-06-26T03:12:51-07:00");
  const [version, setVersion] = useState<string>("1.2.0");
  const [logbook, setLogbook] = useState<{
    timestamp: string;
    author: string;
    description: string;
    trackName: string;
  }[]>([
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
  ]);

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
      return `${videoUrl}?start=${segment.start_sec}&autoplay=1&rel=0`;
    }
    if (selectedSegmentId && selectedSegmentId.startsWith("H")) {
      const hs = selectedTrack.hotspots.find(h => h.id === selectedSegmentId);
      if (hs) {
        return `${videoUrl}?start=${hs.trigger_sec}&autoplay=1&rel=0`;
      }
    }
    return `${videoUrl}?rel=0`;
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

import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, doc, setDoc, getDoc, onSnapshot, collection, getDocs, writeBatch, deleteDoc } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { Track } from '../types';

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Initialize Firestore with custom database ID if configured, with fallback
export const db = (() => {
  try {
    if (firebaseConfig.firestoreDatabaseId) {
      return getFirestore(app, firebaseConfig.firestoreDatabaseId);
    }
  } catch (err) {
    console.warn("Could not initialize custom firestoreDatabaseId, falling back to default:", err);
  }
  return getFirestore(app);
})();

const METADATA_DOC = 'global_meta';
const TRACKS_COLLECTION = 'tracks';
const USER_GPX_COLLECTION = 'user_gpx';

export interface UserUploadedGpxDoc {
  id: string;
  name: string;
  points: { lat: number; lon: number; ele: number }[];
  distanceKm: number;
  eleGain: number;
  color: string;
  trackId?: string;
  createdAt?: string;
}

/**
 * Subscribe to real-time updates for tracks from Firestore
 */
export function subscribeToTracks(onData: (tracks: Track[]) => void, onError?: (err: Error) => void) {
  const tracksRef = collection(db, TRACKS_COLLECTION);
  return onSnapshot(tracksRef, (snapshot) => {
    if (snapshot.empty) {
      onData([]);
      return;
    }
    const tracks: Track[] = [];
    snapshot.forEach((doc) => {
      tracks.push(doc.data() as Track);
    });
    onData(tracks);
  }, (err) => {
    console.error("Firestore tracks subscription error:", err);
    if (onError) onError(err);
  });
}

/**
 * Subscribe to real-time updates for user uploaded GPX files from Firestore
 */
export function subscribeToUserGpx(
  onData: (gpxList: UserUploadedGpxDoc[]) => void,
  onError?: (err: Error) => void
) {
  const gpxRef = collection(db, USER_GPX_COLLECTION);
  return onSnapshot(gpxRef, (snapshot) => {
    const list: UserUploadedGpxDoc[] = [];
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      if (data && data.id && Array.isArray(data.points)) {
        list.push({
          id: data.id,
          name: data.name || 'Traccia GPX',
          points: data.points,
          distanceKm: data.distanceKm || 0,
          eleGain: data.eleGain || 0,
          color: data.color || '#10b981',
          trackId: data.trackId || 'default',
          createdAt: data.createdAt || '',
        });
      }
    });
    // Sort by createdAt newest first if available
    list.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
    onData(list);
  }, (err) => {
    console.error("Firestore user_gpx subscription error:", err);
    if (onError) onError(err);
  });
}

/**
 * Optimizes GPX points for Firestore storage by downsampling if points > maxPoints
 * and rounding coordinates to 6 decimal places (~0.1m precision) to keep document sizes small (<50KB).
 */
export function optimizeGpxPoints(
  points: { lat: number; lon: number; ele: number }[],
  maxPoints = 500
): { lat: number; lon: number; ele: number }[] {
  if (!points || points.length === 0) return [];

  let sampled = points;
  if (points.length > maxPoints) {
    const step = Math.ceil(points.length / maxPoints);
    sampled = [];
    for (let i = 0; i < points.length; i += step) {
      sampled.push(points[i]);
    }
    // Always include the last point
    if (sampled[sampled.length - 1] !== points[points.length - 1]) {
      sampled.push(points[points.length - 1]);
    }
  }

  // Round numbers to reduce payload size
  return sampled.map((p) => ({
    lat: Number((p.lat || 0).toFixed(6)),
    lon: Number((p.lon || 0).toFixed(6)),
    ele: Number((p.ele || 0).toFixed(1)),
  }));
}

/**
 * Save user uploaded GPX file to Firestore
 */
export async function saveUserGpxToFirestore(gpx: UserUploadedGpxDoc) {
  try {
    const optimizedPoints = optimizeGpxPoints(gpx.points, 800);
    const docRef = doc(db, USER_GPX_COLLECTION, gpx.id);
    const cleanDoc: UserUploadedGpxDoc = {
      id: gpx.id,
      name: gpx.name || 'Traccia GPX',
      points: optimizedPoints,
      distanceKm: gpx.distanceKm || 0,
      eleGain: gpx.eleGain || 0,
      color: gpx.color || '#10b981',
      trackId: gpx.trackId || 'default',
      createdAt: gpx.createdAt || new Date().toISOString(),
    };
    await setDoc(docRef, cleanDoc, { merge: true });
    console.log(`Saved GPX ${cleanDoc.name} (${optimizedPoints.length} points) to Firestore successfully.`);
  } catch (err) {
    console.error("Error saving user GPX to Firestore:", err);
    throw err;
  }
}

/**
 * Delete a user uploaded GPX track from Firestore
 */
export async function deleteUserGpxFromFirestore(id: string) {
  try {
    const docRef = doc(db, USER_GPX_COLLECTION, id);
    await deleteDoc(docRef);
    console.log(`Deleted GPX ${id} from Firestore.`);
  } catch (err) {
    console.error("Error deleting user GPX from Firestore:", err);
    throw err;
  }
}

/**
 * Subscribe to real-time updates for global metadata (lastUpdated, version, logbook)
 */
export function subscribeToMetadata(
  onData: (meta: { lastUpdated?: string; version?: string; logbook?: any[] }) => void,
  onError?: (err: Error) => void
) {
  const metaRef = doc(db, 'metadata', METADATA_DOC);
  return onSnapshot(metaRef, (snapshot) => {
    if (snapshot.exists()) {
      onData(snapshot.data());
    } else {
      onData({});
    }
  }, (err) => {
    console.error("Firestore metadata subscription error:", err);
    if (onError) onError(err);
  });
}

/**
 * Save/update a single track in Firestore
 */
export async function saveTrackToFirestore(track: Track) {
  try {
    const trackRef = doc(db, TRACKS_COLLECTION, track.id);
    await setDoc(trackRef, track, { merge: true });
  } catch (err) {
    console.error("Error saving track to Firestore:", err);
    throw err;
  }
}

/**
 * Batch save all tracks and metadata to Firestore
 */
export async function saveAllToFirestore(
  tracks: Track[], 
  metadata: { lastUpdated: string; version: string; logbook: any[] }
) {
  try {
    const batch = writeBatch(db);
    
    // Save metadata
    const metaRef = doc(db, 'metadata', METADATA_DOC);
    batch.set(metaRef, metadata, { merge: true });

    // Save tracks
    tracks.forEach((track) => {
      const trackRef = doc(db, TRACKS_COLLECTION, track.id);
      batch.set(trackRef, track, { merge: true });
    });

    await batch.commit();
    console.log("Successfully saved all data to Firebase Firestore!");
  } catch (err) {
    console.error("Error saving all data to Firestore:", err);
    throw err;
  }
}

/**
 * Check if Firestore has data already seeded
 */
export async function isFirestoreSeeded(): Promise<boolean> {
  try {
    const tracksRef = collection(db, TRACKS_COLLECTION);
    const snapshot = await getDocs(tracksRef);
    return !snapshot.empty;
  } catch (err) {
    console.error("Error checking Firestore seed status:", err);
    return false;
  }
}

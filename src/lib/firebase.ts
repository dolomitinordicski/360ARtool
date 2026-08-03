import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, doc, setDoc, getDoc, onSnapshot, collection, getDocs, writeBatch, deleteDoc } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { Track } from '../types';

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Initialize Firestore with custom database ID if configured
export const db = firebaseConfig.firestoreDatabaseId 
  ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
  : getFirestore(app);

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
      list.push(docSnap.data() as UserUploadedGpxDoc);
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
 * Save user uploaded GPX file to Firestore
 */
export async function saveUserGpxToFirestore(gpx: UserUploadedGpxDoc) {
  try {
    const docRef = doc(db, USER_GPX_COLLECTION, gpx.id);
    await setDoc(docRef, {
      ...gpx,
      createdAt: gpx.createdAt || new Date().toISOString()
    }, { merge: true });
    console.log(`Saved GPX ${gpx.name} to Firestore successfully.`);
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

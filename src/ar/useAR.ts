import { useEffect, useCallback, useRef, useState } from 'react';
import { startAR as nativeStartAR, stopAR as nativeStopAR } from './ar-plugin';
import type { LiveSessionConfig } from '../decks/hooks/useLiveSession';

// Map AR image names (set in Xcode ARImages asset catalog) to lesson identifiers.
// Values are search terms matched against lesson titles from Postgres.
const MARKER_TO_LESSON: Record<string, string> = {
  'page-1': 'Microscopy',
  'page-2': 'Python',
  'page-3': 'Python',
};

// Server URL from env — Cloud Run in prod, localhost in dev
const SERVER_WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:3001';
const SERVER_HTTP_URL = SERVER_WS_URL.replace(/^ws/, 'http');

export function markerToLesson(marker: string | null): string | null {
  if (!marker) return null;
  return MARKER_TO_LESSON[marker] ?? null;
}

// Extract a session code from any URL containing /join/CODE
function extractSessionCode(qrCode: string): string | null {
  const match = qrCode.match(/\/join\/([A-Z0-9]{4,8})/i);
  return match ? match[1].toUpperCase() : null;
}

// Build a LiveSessionConfig from a session code by verifying with the server.
export async function buildLiveSessionFromCode(
  sessionCode: string,
  studentName: string
): Promise<LiveSessionConfig | { error: string }> {
  try {
    const res = await fetch(`${SERVER_HTTP_URL}/api/session/${sessionCode}`);
    if (!res.ok) return { error: 'Session not found. Check the code and try again.' };
    const data = await res.json();
    return {
      serverUrl: SERVER_WS_URL,
      sessionId: sessionCode,
      studentName: studentName.trim() || `Student ${Math.floor(Math.random() * 100)}`,
      lessonPath: data.lessonId || '',
    };
  } catch {
    return { error: 'Could not reach the session server.' };
  }
}

interface Options {
  onLessonDetected: (lessonPath: string) => void;
  onSessionDetected?: (config: LiveSessionConfig) => void;
  studentName?: string;
}

export function useAR(options: Options) {
  const onLessonRef = useRef(options.onLessonDetected);
  onLessonRef.current = options.onLessonDetected;
  const onSessionRef = useRef(options.onSessionDetected);
  onSessionRef.current = options.onSessionDetected;
  const studentNameRef = useRef(options.studentName ?? '');
  studentNameRef.current = options.studentName ?? '';

  const [marker, setMarker] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [qrError, setQrError] = useState<string | null>(null);

  useEffect(() => {
    const handleMarkerDetected = (e: Event) => {
      const { marker } = (e as CustomEvent<{ marker: string }>).detail;
      setMarker(marker);
    };
    const handleMarkerLost = (e: Event) => {
      const { marker: lost } = (e as CustomEvent<{ marker: string }>).detail;
      setMarker(prev => (prev === lost ? null : prev));
    };
    const handleARStarted = () => setRunning(true);
    const handleARStopped = () => {
      setRunning(false);
      setMarker(null);
      setZoom(1);
    };
    const handleZoom = (e: Event) => {
      const { zoom } = (e as CustomEvent<{ zoom: number }>).detail;
      setZoom(zoom);
    };
    const handleQR = async (e: Event) => {
      const { code: rawCode } = (e as CustomEvent<{ code: string }>).detail;
      console.log('[AR] qr detected:', rawCode);
      setQrError(null);

      const sessionCode = extractSessionCode(rawCode);
      if (!sessionCode) {
        setQrError('QR not recognised — expected a session join link.');
        return;
      }

      const result = await buildLiveSessionFromCode(sessionCode, studentNameRef.current);
      if ('error' in result) {
        setQrError(result.error);
        return;
      }
      nativeStopAR();
      onSessionRef.current?.(result);
    };

    window.addEventListener('ar_markerDetected', handleMarkerDetected);
    window.addEventListener('ar_markerLost', handleMarkerLost);
    window.addEventListener('ar_arStarted', handleARStarted);
    window.addEventListener('ar_arStopped', handleARStopped);
    window.addEventListener('ar_zoomChanged', handleZoom);
    window.addEventListener('ar_qrDetected', handleQR);
    return () => {
      window.removeEventListener('ar_markerDetected', handleMarkerDetected);
      window.removeEventListener('ar_markerLost', handleMarkerLost);
      window.removeEventListener('ar_arStarted', handleARStarted);
      window.removeEventListener('ar_arStopped', handleARStopped);
      window.removeEventListener('ar_zoomChanged', handleZoom);
      window.removeEventListener('ar_qrDetected', handleQR);
    };
  }, []);

  const startAR = useCallback(() => {
    setQrError(null);
    nativeStartAR();
  }, []);

  const stopAR = useCallback(() => {
    nativeStopAR();
  }, []);

  const openCurrentLesson = useCallback(() => {
    const lesson = markerToLesson(marker);
    if (!lesson) return;
    nativeStopAR();
    onLessonRef.current(lesson);
  }, [marker]);

  // Manual entry — session code only, no IP needed
  const joinByCode = useCallback(async (code: string) => {
    setQrError(null);
    const result = await buildLiveSessionFromCode(code.trim().toUpperCase(), studentNameRef.current);
    if ('error' in result) {
      setQrError(result.error);
      return false;
    }
    nativeStopAR();
    onSessionRef.current?.(result);
    return true;
  }, []);

  return { startAR, stopAR, openCurrentLesson, joinByCode, marker, running, zoom, qrError };
}

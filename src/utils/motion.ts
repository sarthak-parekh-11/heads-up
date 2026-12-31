// Device motion / orientation tilt detection for Heads Up forehead gameplay
// Tilt screen DOWN (facing floor) = CORRECT
// Tilt screen UP (facing ceiling) = SKIP

export type MotionPermissionState = 'granted' | 'denied' | 'prompt' | 'unsupported';

interface DeviceOrientationEventiOS extends DeviceOrientationEvent {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

export function isMotionSupported(): boolean {
  return typeof window !== 'undefined' && 'DeviceOrientationEvent' in window;
}

export function needsiOSMotionPermission(): boolean {
  if (!isMotionSupported()) return false;
  const ctor = window.DeviceOrientationEvent as unknown as DeviceOrientationEventiOS;
  return typeof ctor?.requestPermission === 'function';
}

export async function requestMotionPermission(): Promise<MotionPermissionState> {
  if (!isMotionSupported()) return 'unsupported';
  const ctor = window.DeviceOrientationEvent as unknown as DeviceOrientationEventiOS;
  if (typeof ctor?.requestPermission === 'function') {
    try {
      const result = await ctor.requestPermission();
      return result === 'granted' ? 'granted' : 'denied';
    } catch {
      return 'denied';
    }
  }
  return 'granted';
}

/**
 * Computes forehead tilt angle relative to neutral vertical hold.
 * In portrait forehead mode, phone faces friends with screen upright:
 * beta is around ~90° when vertical.
 * Tilting screen DOWN toward floor -> beta drops below 90° (or gravity z < 0).
 * Tilting screen UP toward ceiling -> beta rises above 90° (or gravity z > 0).
 *
 * Returns signed delta in degrees:
 *   negative => tilted DOWN (CORRECT)
 *   positive => tilted UP (SKIP)
 */
export function computePortraitTiltDelta(beta: number | null, gamma: number | null, baselineBeta: number): number | null {
  if (beta === null || Number.isNaN(beta)) return null;
  // Normalize relative to baseline (typically ~90 deg in portrait hold)
  const delta = beta - baselineBeta;
  // Guard against extreme gimbal noise when phone lies totally flat on table (gamma > 75)
  if (gamma !== null && Math.abs(gamma) > 78 && Math.abs(delta) > 70) {
    return null;
  }
  return delta;
}

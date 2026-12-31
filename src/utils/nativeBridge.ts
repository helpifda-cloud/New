import { App as CapApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { Share } from '@capacitor/share';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';

export type HapticKind = 'light' | 'medium' | 'heavy' | 'success' | 'warning';

export function isNativeAndroid(): boolean {
  return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
}

export async function triggerHaptic(kind: HapticKind = 'light'): Promise<void> {
  try {
    if (Capacitor.isNativePlatform()) {
      if (kind === 'success') {
        await Haptics.notification({ type: NotificationType.Success });
      } else if (kind === 'warning') {
        await Haptics.notification({ type: NotificationType.Warning });
      } else {
        const style =
          kind === 'heavy'
            ? ImpactStyle.Heavy
            : kind === 'medium'
              ? ImpactStyle.Medium
              : ImpactStyle.Light;
        await Haptics.impact({ style });
      }
      return;
    }

    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      const duration = kind === 'success' ? 28 : kind === 'heavy' ? 24 : kind === 'medium' ? 16 : 10;
      navigator.vibrate(duration);
    }
  } catch {
    // Gracefully ignore devices without haptic hardware
  }
}

export const APP_SHARE_BASE_URL =
  'https://ais-pre-go24ctpggmkvgtda2tlnxa-137543318582.asia-northeast1.run.app';

export function buildParticipantShareUrl(participantId: string): string {
  if (typeof window !== 'undefined') {
    const origin = window.location.origin;
    if (origin.startsWith('http') && !origin.includes('localhost')) {
      return `${origin}/?participant=${encodeURIComponent(participantId)}`;
    }
  }
  return `${APP_SHARE_BASE_URL}/?participant=${encodeURIComponent(participantId)}`;
}

export async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback
  }
  try {
    if (typeof document !== 'undefined') {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (ok) return true;
    }
  } catch {
    // Ignore fallback failure
  }
  return false;
}

export async function nativeShare(
  title: string,
  text: string,
  url?: string,
): Promise<'native' | 'clipboard' | 'failed'> {
  const fullMessage = url ? `${text}\n${url}` : text;
  try {
    if (Capacitor.isNativePlatform()) {
      await Share.share({
        title,
        text,
        url,
        dialogTitle: title,
      });
      return 'native';
    }

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      await navigator.share({ title, text, url });
      return 'native';
    }
  } catch {
    // Fallback below if OS share sheet dismissed or unsupported in WebView
  }

  const copied = await copyTextSafely(fullMessage);
  return copied ? 'clipboard' : 'failed';
}

export function initNativeShell(onBackPressed: () => boolean): () => void {
  let backListener: { remove: () => Promise<void> } | null = null;

  const setup = async () => {
    if (!Capacitor.isNativePlatform()) return;

    try {
      await StatusBar.setStyle({ style: Style.Dark });
      await StatusBar.setBackgroundColor({ color: '#061630' });
    } catch {
      // Ignore if unsupported
    }

    try {
      await SplashScreen.hide({ fadeOutDuration: 350 });
    } catch {
      // Ignore if already hidden
    }

    try {
      backListener = await CapApp.addListener('backButton', () => {
        const handled = onBackPressed();
        if (!handled) {
          CapApp.exitApp();
        }
      });
    } catch {
      // Ignore listener setup error
    }
  };

  void setup();

  return () => {
    if (backListener) {
      void backListener.remove();
    }
  };
}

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

export async function nativeShare(title: string, text: string, url?: string): Promise<'native' | 'clipboard' | 'failed'> {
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

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(url ? `${text} ${url}` : text);
      return 'clipboard';
    }
  } catch {
    // User cancelled share sheet or clipboard unavailable
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        return 'clipboard';
      }
    } catch {
      return 'failed';
    }
  }
  return 'failed';
}

export function initNativeShell(onBackPressed: () => boolean): () => void {
  let backListener: { remove: () => Promise<void> } | null = null;

  const setup = async () => {
    if (!Capacitor.isNativePlatform()) return;

    try {
      await StatusBar.setStyle({ style: Style.Dark });
      await StatusBar.setBackgroundColor({ color: '#050402' });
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

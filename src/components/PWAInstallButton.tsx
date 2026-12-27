import React, { useState } from 'react';
import { Download, Share, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton({ compact = false }: { compact?: boolean }) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`gold-btn rounded-full font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
          compact ? 'px-3.5 py-1.5 text-[11px]' : 'w-full py-2.5 px-4 text-[12px]'
        }`}
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        Install App
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`gold-outline-btn rounded-full font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
            compact ? 'px-3.5 py-1.5 text-[11px]' : 'w-full py-2.5 px-4 text-[12px]'
          }`}
        >
          <Share className="w-3.5 h-3.5 text-[#f5cf6e] shrink-0" />
          Install App
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="gold-card-glow rounded-[24px] max-w-sm w-full p-5 text-center relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Close install guide"
                className="absolute top-3 right-3 w-8 h-8 rounded-full gold-outline-btn flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4 text-[#fce597]" />
              </button>
              <h3 className="gold-text text-[20px] font-bold font-serif">
                Install on iPhone / iPad
              </h3>
              <p className="mt-3 text-[13px] text-[#fff2d2] leading-relaxed text-left">
                1. Tap the <strong>Share</strong> icon in Safari toolbar.
                <br />
                2. Scroll down and tap <strong>Add to Home Screen</strong>.
                <br />
                3. Tap <strong>Add</strong> to launch COUTURE D&apos;OR like a native app.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full gold-btn rounded-full py-2.5 text-[13px] font-extrabold cursor-pointer"
              >
                Got It
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[60] gold-card-glow rounded-full px-4 py-2 text-[11.5px] font-bold text-[#ffe89e] inline-flex items-center gap-2 whitespace-nowrap">
      <WifiOff className="w-3.5 h-3.5 text-[#f5cf6e]" />
      Offline Mode — Cached view active
    </div>
  );
}

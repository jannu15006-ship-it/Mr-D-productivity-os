import React, { useState, useEffect } from 'react';
import { Download, Smartphone, Share, PlusSquare, X, CheckCircle2, Sparkles } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export const usePWAInstall = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState<boolean>(false);
  const [isIOS, setIsIOS] = useState<boolean>(false);
  const [isInstalled, setIsInstalled] = useState<boolean>(false);

  useEffect(() => {
    // Check if running as installed standalone app
    const checkStandalone = () => {
      const isStandaloneMode = 
        window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as any).standalone === true ||
        document.referrer.includes('android-app://');
      setIsStandalone(isStandaloneMode);
      if (isStandaloneMode) setIsInstalled(true);
    };

    checkStandalone();

    // Check iOS
    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIosDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIosDevice);

    // Capture Chrome/Android/Edge beforeinstallprompt
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      console.log('[PWA] Mr D successfully installed!');
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const promptInstall = async (): Promise<'accepted' | 'dismissed' | 'manual_instructions'> => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
      return choice.outcome;
    }
    return 'manual_instructions';
  };

  return {
    canInstall: !isStandalone && !isInstalled,
    isStandalone,
    isIOS,
    promptInstall,
    hasNativePrompt: !!deferredPrompt,
  };
};

interface InstallPromptProps {
  onInstalled?: () => void;
}

export const InstallPrompt: React.FC<InstallPromptProps> = () => {
  const { canInstall, isIOS, promptInstall, hasNativePrompt } = usePWAInstall();
  const [showIOSModal, setShowIOSModal] = useState(false);
  const [showDesktopHelp, setShowDesktopHelp] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  // If already installed or user dismissed the banner, don't show floating banner
  if (!canInstall || dismissed) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isIOS) {
      setShowIOSModal(true);
      return;
    }

    if (hasNativePrompt) {
      await promptInstall();
    } else {
      setShowDesktopHelp(true);
    }
  };

  return (
    <>
      {/* Floating Bottom Quick Install Banner */}
      <aside aria-label="Install App" className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-40 animate-in fade-in slide-in-from-bottom duration-300">
        <div className="bg-white/95 backdrop-blur-md border border-rose-200/90 rounded-2xl shadow-xl p-3.5 sm:p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-200 to-indigo-100 flex items-center justify-center shrink-0 border border-rose-200 shadow-2xs">
              <Sparkles className="w-5 h-5 text-rose-500" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="font-serif font-bold text-sm text-slate-800">Install Mr D App</h4>
                <span className="text-[10px] font-sans font-bold px-1.5 py-0.2 rounded-full bg-rose-100 text-rose-700">PWA</span>
              </div>
              <p className="text-xs text-slate-500">Fast 1-tap homescreen launch &amp; works 100% offline</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={handleInstallClick}
              className="px-3 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-sans font-bold text-xs shadow-xs transition flex items-center gap-1.5 active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Install</span>
            </button>
            <button
              onClick={() => setDismissed(true)}
              className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
              title="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* iOS Safari Installation Guide Modal */}
      {showIOSModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-rose-100 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-rose-500" />
                <h3 className="font-serif font-black text-lg text-slate-800">Install on iPhone / iPad</h3>
              </div>
              <button
                onClick={() => setShowIOSModal(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              Apple Safari lets you install Mr D directly to your home screen in 3 quick taps:
            </p>

            <ol className="space-y-3 text-xs text-slate-700 mb-6">
              <li className="flex items-start gap-2.5 bg-rose-50/60 p-2.5 rounded-xl border border-rose-100">
                <div className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0 font-bold text-[11px]">1</div>
                <div>
                  Tap the <span className="font-bold inline-flex items-center gap-1 text-slate-900"><Share className="w-3.5 h-3.5 inline text-blue-500" /> Share</span> icon at the bottom of your Safari screen.
                </div>
              </li>
              <li className="flex items-start gap-2.5 bg-rose-50/60 p-2.5 rounded-xl border border-rose-100">
                <div className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0 font-bold text-[11px]">2</div>
                <div>
                  Scroll down and tap <span className="font-bold inline-flex items-center gap-1 text-slate-900"><PlusSquare className="w-3.5 h-3.5 inline text-slate-800" /> Add to Home Screen</span>.
                </div>
              </li>
              <li className="flex items-start gap-2.5 bg-rose-50/60 p-2.5 rounded-xl border border-rose-100">
                <div className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0 font-bold text-[11px]">3</div>
                <div>
                  Tap <span className="font-bold text-slate-900">Add</span> in the top-right corner. Mr D will open as a full-screen app!
                </div>
              </li>
            </ol>

            <button
              onClick={() => setShowIOSModal(false)}
              className="w-full py-2.5 rounded-xl bg-rose-500 text-white font-bold text-sm shadow-xs hover:bg-rose-600 transition"
            >
              Got it!
            </button>
          </div>
        </div>
      )}

      {/* Desktop / Other Browser Guide Modal */}
      {showDesktopHelp && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-rose-100 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Download className="w-5 h-5 text-rose-500" />
                <h3 className="font-serif font-black text-lg text-slate-800">Install Mr D App</h3>
              </div>
              <button
                onClick={() => setShowDesktopHelp(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600 mb-6">
              <p>To install Mr D on your PC or Android phone:</p>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-700 space-y-1.5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Look for the <strong>Install</strong> icon in your browser address bar (top right).</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Or click the browser menu (⋮) and select <strong>"Install Mr D"</strong> or <strong>"Add to Home Screen"</strong>.</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowDesktopHelp(false)}
              className="w-full py-2.5 rounded-xl bg-slate-800 text-white font-bold text-sm shadow-xs hover:bg-slate-900 transition"
            >
              Understood
            </button>
          </div>
        </div>
      )}
    </>
  );
};

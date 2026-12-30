// Google AdMob Configuration (WOD Maker)
// Uses Google's OFFICIAL TEST IDs until you replace them with real production IDs.
window.WOD_ADMOB_CONFIG = {
  isTesting: true,
  bannerAdId: 'ca-app-pub-3940256099942544/6300978111',       // Test Banner
  interstitialAdId: 'ca-app-pub-3940256099942544/1033173712', // Test Interstitial
  interstitialEveryNGens: 3, // Max 1 interstitial every 3 WOD generations
};

(function initWodAds() {
  let genCount = 0;
  let admobReady = false;

  function getAdMob() {
    try {
      if (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) {
        return window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob;
      }
    } catch {}
    return null;
  }

  async function setup() {
    const AdMob = getAdMob();
    if (!AdMob || admobReady) return;
    try {
      const cfg = window.WOD_ADMOB_CONFIG;
      await AdMob.initialize({ initializeForTesting: !!cfg.isTesting });
      admobReady = true;
      await AdMob.showBanner({
        adId: cfg.bannerAdId,
        adSize: 'ADAPTIVE_BANNER',
        position: 'BOTTOM_CENTER',
        margin: 62,
        isTesting: !!cfg.isTesting
      });
    } catch (e) {
      console.warn('AdMob init skipped:', e);
    }
  }

  window.onWodGeneratedForAds = async function() {
    const AdMob = getAdMob();
    if (!AdMob || !admobReady) return;
    const cfg = window.WOD_ADMOB_CONFIG;
    genCount += 1;
    if (genCount % (cfg.interstitialEveryNGens || 3) !== 0) return;
    try {
      await AdMob.prepareInterstitial({
        adId: cfg.interstitialAdId,
        isTesting: !!cfg.isTesting
      });
      await AdMob.showInterstitial();
    } catch (e) {
      console.warn('AdMob interstitial skipped:', e);
    }
  };

  document.addEventListener('DOMContentLoaded', setup);
})();

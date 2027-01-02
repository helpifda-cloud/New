/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "registerSW.js",
    "revision": "1872c500de691dce40960bb85481de07"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "52739f0be14c380c2e1a0c65e7d640d9"
  }, {
    "url": "pwa-512x512.png",
    "revision": "d07e53ed494ee77ea767342014b2a5ce"
  }, {
    "url": "pwa-192x192.png",
    "revision": "6cd56035a4619e535ba2a92f16f4474a"
  }, {
    "url": "index.html",
    "revision": "7dbd29606bd70d31b3b83931c870864f"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "61ad9eda024d02bf22b59c12748fef6c"
  }, {
    "url": "assets/web-wqMSYYjc.js",
    "revision": null
  }, {
    "url": "assets/web-ukQd4PhA.js",
    "revision": null
  }, {
    "url": "assets/web-FzwFw-Cy.js",
    "revision": null
  }, {
    "url": "assets/web-B8o3oMqh.js",
    "revision": null
  }, {
    "url": "assets/index-DYeJY5eN.js",
    "revision": null
  }, {
    "url": "assets/index-Ca_-oI81.css",
    "revision": null
  }, {
    "url": "assets/extracted/vote-selina.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/vote-rohan.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/vote-diya.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/vote-aahana.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/video-6.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/video-5.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/video-4.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/video-3.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/video-2.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/video-1.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/sponsors-trophy.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/sponsors-silhouette.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/sp-velvet.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/sp-saimora.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/sp-nextgen.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/sp-newsviews.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/sp-musicframe.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/sp-lamaison.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/sp-journal.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/sp-ifda.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/sp-englady.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/results-winner-3.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/results-winner-2.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/results-winner-1.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/results-queen-left.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/profile-selina-hero.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/profile-gal-3.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/profile-gal-2.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/profile-gal-1.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/p-selina.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/p-rohan.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/p-diya.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/p-arjun.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/p-ananya.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/p-aahana.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/jury-vikram.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/jury-selina.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/jury-rohit.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/jury-diana.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/jury-arjun.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/jury-ananya.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/home-event-banner.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/hero-voting-trophy.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/hero-trophy-register.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/hero-trophy-jury.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/hero-trophy-home.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/hero-queen-videos.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/hero-queen-support.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/hero-queen-register.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/hero-queen-jury.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/hero-queen-home.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/hero-queen-gallery.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/hero-queen-events.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/hero-queen-awards-trophy.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/gallery-6.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/gallery-5.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/gallery-4.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/gallery-3.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/gallery-2.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/gallery-1.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/events-runway.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/cert-statue.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/cert-seal.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/cert-portrait.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/brand-logo.jpg",
    "revision": null
  }, {
    "url": "assets/extracted/brand-logo-crisp.png",
    "revision": null
  }, {
    "url": "assets/aistudio/Screenshot_2026-12-27-14-36-12-41_40deb401b9ffe8e1df2f1cc5ba480b12_f122e8de.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/Screenshot_2026-12-27-14-21-48-70_40deb401b9ffe8e1df2f1cc5ba480b12_1f2db986.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261229-WA0041_4b1c3477.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261229-WA0039_1ca3a663.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261229-WA0010_572f4afa.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261229-WA0009_bbb6a635.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261229-WA0008_61da5821.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261229-WA0007_83f63f79.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261229-WA0006_d3993fa8.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261229-WA0005_f6e7ca8a.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261229-WA0004_a6f919df.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261229-WA0003_aa3bd0ea.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261228-WA0030_a2c57c1f.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261228-WA0024_76652efb.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0067_45f01c19.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0064_aa5e5753.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0063_ac6f5882.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0061_5c694676.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0049_68a87bdf.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0048_93321493.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0047_b25069b9.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0046_df284ea4.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0045_6c1bfe88.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0044_b24069c6.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0033_d7f7d69b.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0032_85f8a56d.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0031_12d36d99.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0030_75f1b3b5.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0029_8ced63bf.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0028_520dcfc1.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0027_6401d6ee.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0026_c026b69a.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0025_d5c07cfc.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0024_acff6e9a.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0023_fdf22c30.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0023_1__fdf22c30.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0022_c9d79585.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0021_c287c2d0.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0020_1ed4995d.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/IMG-20261227-WA0019_5b08de05.jpg",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "61ad9eda024d02bf22b59c12748fef6c"
  }, {
    "url": "pwa-192x192.png",
    "revision": "6cd56035a4619e535ba2a92f16f4474a"
  }, {
    "url": "pwa-512x512.png",
    "revision": "d07e53ed494ee77ea767342014b2a5ce"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "52739f0be14c380c2e1a0c65e7d640d9"
  }, {
    "url": "manifest.webmanifest",
    "revision": "4a0d09fc3052d06f18f77883819592cb"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));

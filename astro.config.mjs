import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://tauepsilonkappa.com",
  // Pages from the old site, so existing links and QR codes keep working.
  redirects: {
    "/activities": "/",
    "/rush/FA27": "/rush/",
    "/rush/WN26": "/rush/",
  },
});

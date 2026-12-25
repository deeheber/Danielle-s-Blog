import { defineConfig, devices } from "@playwright/test"

const isCI = !!process.env.CI

const {
  PLAYWRIGHT_BASE_URL: previewURL,
  CF_ACCESS_CLIENT_ID: accessClientId,
  CF_ACCESS_CLIENT_SECRET: accessClientSecret,
} = process.env
const baseURL = previewURL ?? "http://localhost:4321"

// Playwright sends extra headers to every origin, so block all other hosts to
// keep the Access token from reaching third parties.
const cloudflareAccess = previewURL &&
  accessClientId &&
  accessClientSecret && {
    extraHTTPHeaders: {
      "CF-Access-Client-Id": accessClientId,
      "CF-Access-Client-Secret": accessClientSecret,
    },
    launchOptions: {
      args: [
        `--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE ${new URL(previewURL).hostname}`,
      ],
    },
  }

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: isCI ? "github" : "html",
  use: {
    baseURL,
    trace: "on-first-retry",
    ...cloudflareAccess,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],

  // Starts a local preview server unless PLAYWRIGHT_BASE_URL is set.
  ...(!previewURL && {
    webServer: {
      // Keep Astro in the foreground so Playwright owns the server lifecycle.
      command: "npm run preview -- --ignore-lock",
      url: "http://localhost:4321",
      reuseExistingServer: !isCI,
    },
  }),
})

import { withSentryConfig } from "@sentry/nextjs";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  
  /* config options here */
  // Inject environment variables
  env: {
    // Example: server-side only
    MONGODB_URI: process.env.MONGODB_URI,

    // Example: client-side accessible
    NEXT_PUBLIC_API_URL: "http://localhost:4000",
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY:"pk_test_51T0LlKEGkxBmLIk3tlXOL6H01lEedkXHLuoSvnyToY1aloC58jbPXUP2baR59d0Co9JHv94r4gSOznWqnz44rjaJ00zZCTod7d",
    NEXT_PUBLIC_SENTRY_DSN : "https://c0d27334617d0fd2a82ac2014921043f@o4510940032991232.ingest.us.sentry.io/4510940037120000"
  },
};

export default withSentryConfig(nextConfig, {
  // For all available options, see:
  // https://www.npmjs.com/package/@sentry/webpack-plugin#options

  org: "logixal-7v",

  project: "javascript-nextjs",

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
  // side errors will fail.
  tunnelRoute: "/monitoring",

  webpack: {
    // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
    // See the following for more information:
    // https://docs.sentry.io/product/crons/
    // https://vercel.com/docs/cron-jobs
    automaticVercelMonitors: true,

    // Tree-shaking options for reducing bundle size
    treeshake: {
      // Automatically tree-shake Sentry logger statements to reduce bundle size
      removeDebugLogging: true,
    },
  },
});

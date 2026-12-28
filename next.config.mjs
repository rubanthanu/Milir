// Keep the static hosting option alongside the standard Next.js build.
const staticBuild = process.env.npm_lifecycle_event === 'build:static'

export default {
  devIndicators: false,
  ...(staticBuild && { output: 'export', distDir: 'dist', trailingSlash: true }),
}

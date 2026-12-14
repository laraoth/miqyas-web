/**
 * Re-exports design tokens from tailwind.config.js for programmatic use.
 * All styling must use Tailwind utility classes — not these raw values in CSS.
 */
export {
  brandColors,
  primaryScale,
  secondaryScale,
  tertiaryScale,
  neutralScale,
  statusColors,
  semanticColors,
  eaeTheme as theme,
  default as tailwindConfig,
} from '../../tailwind.config.js'

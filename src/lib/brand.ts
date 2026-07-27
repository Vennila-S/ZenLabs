/** Shared Zenlabs brand tokens — used by the web app and Remotion compositions. */
export const brand = {
  name: "Zenlabs",
  tagline: "From Tutorial Hell to Production Code",
  motionTagline: "Motion, made effortless",
  colors: {
    bg: "#000000",
    bgRaised: "#161b24",
    bgRaised2: "#1d232f",
    text: "#e7ebf2",
    textDim: "#a3abbc",
    gold: "#f2a93b",
    teal: "#35c7a5",
    coral: "#ff6452",
    black: "#000000",
    white: "#ffffff",
  },
  fonts: {
    mono: "JetBrains Mono",
    sans: "Manrope",
    inter: "Inter",
  },
} as const;

/** Static asset paths under /public (also used by Remotion staticFile). */
export const publicAssets = {
  promoVideo: "/zenlabs-promo.mp4",
  logo: "/images/site/zenlabs-logo.png",
  avatars: {
    one: "images/avatar-1.jpg",
    two: "images/avatar-2.jpg",
    three: "images/avatar-3.jpg",
  },
} as const;

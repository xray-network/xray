import { defineConfig } from "@rspress/core"

const base = "/xray-libs/"
const siteOrigin = "https://wiki.xraynetwork.io"

export default defineConfig({
  root: "src/pages",
  outDir: "build/xray-libs",
  base,
  siteOrigin,
  icon: "/xray-x.svg",
  themeDir: "src/theme",
  title: "XRAY Libs",
  logo: { light: "/xray-logo-light.svg", dark: "/xray-logo-dark.svg" },
  logoText: "Libs",
  description: "The XRAY JavaScript SDK and Cardano protocol libraries.",
  head: [
    ["meta", { property: "og:type", content: "website" }],
    ["link", { rel: "apple-touch-icon", href: `${base}xray-icon-180.png` }],
  ],
  route: { cleanUrls: true },
  themeConfig: {
    fallbackHeadingTitle: false,
    darkMode: "dark",
    enableAppearanceAnimation: false,
    nav: [
      { text: "XRAY Wiki", link: siteOrigin + "/" },
      { text: "XRAY JS", link: "/js/" },
      { text: "Cardano Lib", link: "/cardano-lib/" },
    ],
    sidebar: {},
  },
})

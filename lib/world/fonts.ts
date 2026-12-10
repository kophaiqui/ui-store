import {
  Plus_Jakarta_Sans,
  IBM_Plex_Sans,
  Archivo,
  Archivo_Black,
  Nunito,
  Outfit,
  Fraunces,
  Work_Sans,
  JetBrains_Mono,
  Sora,
  Press_Start_2P,
  Roboto,
} from "next/font/google";

// One next/font loader per world font. preload is off, so a browser only
// downloads the font of the world that is actually in use. The CSS variable
// name is `--font-w-{slug}`, which buildWorldCss() refers to.
// next/font needs literal options, so each loader is its own const.
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-w-plus-jakarta-sans" });
const ibmPlexSans = IBM_Plex_Sans({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-w-ibm-plex-sans", weight: ["300", "400", "500", "600"] });
const archivo = Archivo({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-w-archivo" });
const archivoBlack = Archivo_Black({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-w-archivo-black", weight: "400" });
const nunito = Nunito({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-w-nunito" });
const outfit = Outfit({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-w-outfit" });
const fraunces = Fraunces({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-w-fraunces" });
const workSans = Work_Sans({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-w-work-sans" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-w-jetbrains-mono" });
const sora = Sora({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-w-sora" });
const pressStart2P = Press_Start_2P({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-w-press-start-2p", weight: "400" });
const roboto = Roboto({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-w-roboto", weight: ["400", "500", "700"] });

/** Class names that define every `--font-w-*` variable. Put them on <html>. */
export const worldFontClasses = [
  plusJakartaSans, ibmPlexSans, archivo, archivoBlack, nunito, outfit,
  fraunces, workSans, jetbrainsMono, sora, pressStart2P, roboto,
]
  .map((f) => f.variable)
  .join(" ");
